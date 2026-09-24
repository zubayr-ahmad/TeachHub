# PGVector RAG Example

This is the runnable example for lessons 18 and 19. It performs the lesson steps in order: create the vector table if needed, add three documents when the table is empty, print the retrieved documents, and answer one question with a small RAG chain.

The pgvector extension must be installed on the PostgreSQL server. Lesson 18 also gives an optional pgvector Docker command when the native server does not provide the extension.

## Setup

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Open `.env` and set the PostgreSQL password and Google API key.

## Run

```powershell
python app.py "When can I return a purchase?"
```

Try an unsupported question to see the grounding rule:

```powershell
python app.py "Does the store repair phones?"
```

The first run creates `rag_documents` and inserts the seed documents. Later runs reuse them.
