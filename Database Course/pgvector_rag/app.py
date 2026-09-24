import argparse
import os

from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import Runnable, RunnablePassthrough
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
)
from langchain_postgres import PGEngine, PGVectorStore
from sqlalchemy import create_engine, inspect, text

TABLE_NAME = "rag_documents"
VECTOR_SIZE = 768

SEED_DOCUMENTS = [
    Document(
        page_content="Returns are accepted within 14 days with the original receipt.",
        metadata={"source": "returns-policy"},
    ),
    Document(
        page_content="Standard delivery takes three to five working days.",
        metadata={"source": "shipping-policy"},
    ),
    Document(
        page_content="Customers can pay by card, bank transfer, or cash on delivery.",
        metadata={"source": "payment-policy"},
    ),
]

SEED_IDS = [
    "returns-policy",
    "shipping-policy",
    "payment-policy",
]


def require_database_url() -> str:
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise RuntimeError("DATABASE_URL is missing from .env")
    return database_url


def create_vector_store(database_url: str) -> PGVectorStore:
    sql_engine = create_engine(database_url, pool_pre_ping=True)

    with sql_engine.begin() as connection:
        connection.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))

    pg_engine = PGEngine.from_connection_string(url=database_url)

    if not inspect(sql_engine).has_table(TABLE_NAME):
        pg_engine.init_vectorstore_table(
            table_name=TABLE_NAME,
            vector_size=VECTOR_SIZE,
        )

    embeddings = GoogleGenerativeAIEmbeddings(
        model="gemini-embedding-2",
        output_dimensionality=VECTOR_SIZE,
    )

    vector_store = PGVectorStore.create_sync(
        engine=pg_engine,
        table_name=TABLE_NAME,
        embedding_service=embeddings,
    )

    with sql_engine.connect() as connection:
        document_count = connection.execute(
            text("SELECT COUNT(*) FROM rag_documents")
        ).scalar_one()

    if document_count == 0:
        vector_store.add_documents(SEED_DOCUMENTS, ids=SEED_IDS)

    sql_engine.dispose()
    return vector_store


def format_documents(documents: list[Document]) -> str:
    return "\n\n".join(document.page_content for document in documents)


def build_rag_chain(vector_store: PGVectorStore) -> Runnable[str, str]:
    retriever = vector_store.as_retriever(search_kwargs={"k": 3})
    prompt = ChatPromptTemplate.from_template("""
Answer only from the context below.
If the answer is not in the context, say that you do not know.

Context:
{context}

Question: {question}
""")
    model = ChatGoogleGenerativeAI(model="gemini-3.8-flash", temperature=0)

    return (
        {
            "context": retriever | format_documents,
            "question": RunnablePassthrough(),
        }
        | prompt
        | model
        | StrOutputParser()
    )


def main() -> None:
    load_dotenv()

    parser = argparse.ArgumentParser(description="Ask the PostgreSQL RAG example")
    parser.add_argument("question")
    arguments = parser.parse_args()

    vector_store = create_vector_store(require_database_url())
    matches = vector_store.similarity_search(arguments.question, k=3)

    print("Retrieved documents:")
    for document in matches:
        print(f"- {document.metadata.get('source')}: {document.page_content}")

    answer = build_rag_chain(vector_store).invoke(arguments.question)
    print(f"\nAnswer:\n{answer}")


if __name__ == "__main__":
    main()
