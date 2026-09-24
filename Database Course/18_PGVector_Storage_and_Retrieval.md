# 18 — PGVector Storage and Retrieval

PostgreSQL stores text, numbers, dates, and other normal database values.

In this lesson, it will also store embeddings.

You already know what an embedding is. The new part is using PostgreSQL as the vector store.

We will do four things:

```text
enable pgvector
      ↓
create a vector table
      ↓
store LangChain documents
      ↓
retrieve relevant documents
```

The complete application is in [pgvector_rag](pgvector_rag/README.md). This lesson stops after retrieval. Lesson 19 uses the retrieved documents in RAG.

## 1. What does pgvector add?

PostgreSQL already understands conditions such as:

```sql
WHERE price > 5000
WHERE category = 'Office'
```

An embedding is different. It is a list of numbers:

```text
[0.018, -0.041, 0.072, ...]
```

The **pgvector** extension adds:

- a `vector` column type;
- calculations for comparing vectors;
- similarity search.

It lets us keep document text, metadata, and embeddings in PostgreSQL.

## 2. Enable the extension

The pgvector software must be installed on the PostgreSQL server. Enable it inside the `shop` database:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Check it:

```sql
SELECT extname, extversion
FROM pg_extension
WHERE extname = 'vector';
```

You should see one row named `vector`.

If PostgreSQL says the extension is unavailable, install pgvector for that PostgreSQL version. Python can enable installed server software, but it cannot install the extension files.

### Optional Docker server

If pgvector is not available in the Windows installation, start a separate pgvector server:

```powershell
docker run --name course-pgvector `
    -e POSTGRES_PASSWORD=postgres `
    -e POSTGRES_DB=shop `
    -p 5433:5432 `
    -d pgvector/pgvector:pg17
```

Use this URL for that server:

```text
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5433/shop
```

Use either the original server with pgvector installed or this Docker server.

## 3. Prepare the Python project

Open a terminal inside `Database Course/pgvector_rag`:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Set the database URL and API key in `.env`:

```text
DATABASE_URL=postgresql+psycopg://postgres:your_password@localhost:5432/shop
GOOGLE_API_KEY=your_google_api_key
```

## 4. Create the embedding model

```python
from langchain_google_genai import GoogleGenerativeAIEmbeddings

VECTOR_SIZE = 768

embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2",
    output_dimensionality=VECTOR_SIZE,
)
```

The model returns 768 numbers, so the database column must also use 768 numbers:

```text
embedding output = 768
vector column    = vector(768)
```

The sizes must match. Documents and questions must also use the same embedding model.

## 5. Connect and create the table

Load the database URL in the same way as lesson 17:

```python
import os

from dotenv import load_dotenv

load_dotenv()

database_url = os.getenv("DATABASE_URL")
if not database_url:
    raise RuntimeError("DATABASE_URL is missing from .env")
```

Create the normal SQLAlchemy connection first:

```python
from sqlalchemy import create_engine, text

sql_engine = create_engine(database_url)

with sql_engine.begin() as connection:
    connection.execute(
        text("CREATE EXTENSION IF NOT EXISTS vector")
    )
```

Create LangChain's PostgreSQL engine:

```python
from langchain_postgres import PGEngine

pg_engine = PGEngine.from_connection_string(
    url=database_url
)
```

Check whether the table already exists:

```python
from sqlalchemy import inspect

TABLE_NAME = "rag_documents"
table_exists = inspect(sql_engine).has_table(TABLE_NAME)
```

Create it only when it is missing:

```python
if not table_exists:
    pg_engine.init_vectorstore_table(
        table_name=TABLE_NAME,
        vector_size=VECTOR_SIZE,
    )
```

The first run creates `rag_documents`. Later runs reuse it. Students do not need to write the embedding-table schema manually.

## 6. Create the LangChain vector store

```python
from langchain_postgres import PGVectorStore

store = PGVectorStore.create_sync(
    engine=pg_engine,
    table_name=TABLE_NAME,
    embedding_service=embeddings,
)
```

The parts have separate jobs:

```text
PGEngine       manages the PostgreSQL connection
embeddings     converts text into vectors
PGVectorStore  stores and searches documents
```

## 7. Add documents

Create three small documents:

```python
from langchain_core.documents import Document

documents = [
    Document(
        page_content="Returns are accepted within 14 days with the receipt.",
        metadata={"source": "returns"},
    ),
    Document(
        page_content="Standard delivery takes three to five working days.",
        metadata={"source": "shipping"},
    ),
    Document(
        page_content="Customers can pay by card or cash on delivery.",
        metadata={"source": "payment"},
    ),
]
```

Store them:

```python
store.add_documents(
    documents,
    ids=["returns", "shipping", "payment"],
)
```

LangChain embeds each document, then stores its ID, text, metadata, and vector.

The provided application checks the row count first. It only adds the sample documents when the table is empty. This prevents duplicates on later runs.

## 8. Retrieve relevant documents

```python
question = "How many days do I have to return an item?"

matches = store.similarity_search(
    question,
    k=2,
)
```

This happens in order:

1. The question becomes an embedding.
2. PostgreSQL compares it with the stored embeddings.
3. The closest two documents are returned.

Print them:

```python
for document in matches:
    print(document.metadata["source"])
    print(document.page_content)
```

The returns document should be near the top.

## 9. Check the database

Run the provided application:

```powershell
python app.py "How many days do I have to return an item?"
```

For this lesson, focus on the `Retrieved documents` part of the output. Lesson 19 explains the generated answer.

Confirm that the table exists:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_name = 'rag_documents';
```

Count the documents:

```sql
SELECT COUNT(*)
FROM rag_documents;
```

Run the program again. The count should not increase.

## Your turn

1. Run the application and confirm that `rag_documents` is created.
2. Check the row count in pgAdmin.
3. Search for a question about returns.
4. Search for a question about delivery.
5. Print the retrieved source and text.

## Checkpoint

Explain:

1. what pgvector adds to PostgreSQL;
2. why the two vector sizes must match;
3. when `rag_documents` is created;
4. why the documents are only added to an empty table;
5. what happens during `similarity_search`.
