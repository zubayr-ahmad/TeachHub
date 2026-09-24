# 19 — Building RAG with PGVector

Lesson 18 stored documents in PostgreSQL and retrieved relevant documents.

Now we will use those documents in a RAG chain.

You already know the normal RAG flow:

```text
question → retriever → context → prompt → model → answer
```

The only change is the retriever. It now reads from PostgreSQL instead of an in-memory vector store.

## 1. Start from working retrieval

Do not build the RAG chain until this works:

```python
matches = store.similarity_search(
    "When can I return an item?",
    k=3,
)

for document in matches:
    print(document.page_content)
```

Check that the returns document appears. If retrieval is wrong, the model will receive the wrong context.

## 2. Create the retriever

Turn the same store into a LangChain retriever:

```python
retriever = store.as_retriever(
    search_kwargs={"k": 3}
)
```

Test it directly:

```python
documents = retriever.invoke(
    "When can I return an item?"
)

for document in documents:
    print(document.metadata["source"])
    print(document.page_content)
```

`k=3` means the retriever returns the three closest documents.

## 3. Convert documents into one context string

The retriever returns a list of `Document` objects. The prompt needs text.

```python
from langchain_core.documents import Document


def format_documents(documents: list[Document]) -> str:
    return "\n\n".join(
        document.page_content for document in documents
    )
```

Test it before continuing:

```python
context = format_documents(documents)
print(context)
```

You should see the retrieved document text joined together.

## 4. Create a grounded prompt

```python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_template("""
Answer only from the context.
If the answer is not in the context, say that you do not know.

Context:
{context}

Question: {question}
""")
```

The instruction is important. It tells the model not to answer from general knowledge when the documents do not contain the answer.

## 5. Create the chat model

```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(
    model="gemini-3.8-flash",
    temperature=0,
)
```

The embedding model and chat model do different work:

```text
embedding model → creates vectors for retrieval
chat model      → writes the final answer
```

## 6. Connect the chain

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

rag_chain = (
    {
        "context": retriever | format_documents,
        "question": RunnablePassthrough(),
    }
    | prompt
    | model
    | StrOutputParser()
)
```

Read the first part carefully:

```text
context  = retrieve documents, then format them
question = pass the original question forward
```

Then the prompt sends both values to the chat model.

## 7. Ask a supported question

```python
answer = rag_chain.invoke(
    "When can I return a purchase?"
)

print(answer)
```

The answer should use the 14-day information from the stored document.

## 8. Ask an unsupported question

```python
answer = rag_chain.invoke(
    "Does the store repair phones?"
)

print(answer)
```

The documents do not discuss repairs. The answer should say that it does not know.

If it invents an answer, check these two things:

1. Print the retrieved documents.
2. Check that the prompt says to answer only from context.

## 9. Run the complete application

```powershell
python app.py "When can I return a purchase?"
```

The program prints the retrieved documents before the answer. Keep that behavior while learning. It makes RAG problems easier to understand.

The full run is:

```text
1. create or reuse the vector table
2. add documents only if the table is empty
3. retrieve relevant documents
4. print those documents
5. format them as context
6. generate the answer
```

## Your turn

1. Ask a question about returns.
2. Ask a question about delivery.
3. Ask a question that the documents cannot answer.
4. Add a document about opening hours.
5. Clear the practice table and run the application to store the updated documents.
6. Ask about opening hours and inspect the retrieved source.

To clear only the practice vector data:

```sql
TRUNCATE TABLE rag_documents;
```

## Checkpoint

Explain:

1. what the retriever returns;
2. why the documents must be formatted;
3. what the embedding model does;
4. what the chat model does;
5. why retrieved documents should be printed before debugging the answer;
6. how the prompt handles a question that the documents cannot answer.

