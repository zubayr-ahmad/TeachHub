# 17 — Connecting Python with SQLAlchemy

Until now, pgAdmin has sent our SQL to PostgreSQL. A Python program can do the same thing.

The flow is:

```text
Python program → SQLAlchemy → PostgreSQL
```

In this lesson we will only learn the connection and run normal SQL from Python. We will not use the ORM. ORM will be covered later in the backend course.

The complete example is in [sqlalchemy_app](sqlalchemy_app/README.md).

## 1. What we need

We will install three packages:

```text
SQLAlchemy    creates and manages the connection
Psycopg       lets Python communicate with PostgreSQL
python-dotenv reads the database details from a .env file
```

SQLAlchemy can also work with databases such as MySQL and SQLite. The connection URL changes, but the main connection pattern remains similar.

## 2. Create the Python environment

Open a terminal inside `Database Course/sqlalchemy_app` and run each command separately:

```powershell
python -m venv .venv
```

Activate it:

```powershell
.venv\Scripts\Activate.ps1
```

Install the packages:

```powershell
python -m pip install -r requirements.txt
```

Create your local environment file:

```powershell
Copy-Item .env.example .env
```

## 3. Write the database URL

Open `.env`:

```text
DATABASE_URL=postgresql+psycopg://postgres:your_password@localhost:5432/shop
```

Replace `your_password` with the PostgreSQL password created in lesson 05.

Read the URL from left to right:

```text
postgresql+psycopg://postgres:password@localhost:5432/shop
|          |          |        |         |    |
database   driver     username password  port database name
```

Do not put the real password directly in `app.py`. Do not commit the `.env` file.

## 4. Load the URL in Python

Create `app.py` and begin with:

```python
import os

from dotenv import load_dotenv

load_dotenv()

database_url = os.getenv("DATABASE_URL")

if not database_url:
    raise RuntimeError("DATABASE_URL is missing from .env")
```

`load_dotenv()` reads `.env`. `os.getenv()` gets the value named `DATABASE_URL`.

At this point, Python knows the address of the database, but it has not connected yet.

## 5. Create the SQLAlchemy engine

Add this import:

```python
from sqlalchemy import create_engine
```

Then create the engine:

```python
engine = create_engine(database_url)
```

The engine remembers how to reach PostgreSQL. It also manages database connections for the program.

Creating the engine does not prove that the password is correct. We must open a connection and run a query.

## 6. Test the connection

Import `text`:

```python
from sqlalchemy import create_engine, text
```

Then run the same query we used in pgAdmin:

```python
with engine.connect() as connection:
    result = connection.execute(
        text("SELECT current_database()")
    )
    database_name = result.scalar_one()

print(f"Connected to {database_name}")
```

Run the program:

```powershell
python app.py
```

The output should be:

```text
Connected to shop
```

What happened?

1. `engine.connect()` opened a database connection.
2. `connection.execute()` sent the SQL query.
3. PostgreSQL returned one value.
4. `scalar_one()` took that one value from the result.
5. The `with` block returned the connection when the work finished.

## 7. Read several rows

Now replace the test query with a product query:

```python
query = text("""
    SELECT id, name, price, quantity
    FROM products
    WHERE active = TRUE
    ORDER BY price
""")

with engine.connect() as connection:
    rows = connection.execute(query).mappings().all()

for row in rows:
    print(row["name"], row["price"], row["quantity"])
```

`.mappings()` lets us read a column by its name, such as `row["name"]`.

The SQL is still normal SQL. SQLAlchemy sends it to PostgreSQL and gives the result back to Python.

## 8. Send a value safely

Suppose the category comes from the user. Do not place it inside the SQL with an f-string.

Write a placeholder named `:category`:

```python
query = text("""
    SELECT id, name, price, quantity
    FROM products
    WHERE category = :category
      AND active = TRUE
    ORDER BY price
""")
```

Send the value separately:

```python
with engine.connect() as connection:
    rows = connection.execute(
        query,
        {"category": "Accessories"},
    ).mappings().all()
```

This is a **bound parameter**:

```text
SQL placeholder  :category
Python value     Accessories
```

The driver handles the value safely. This prevents SQL injection and also handles quotes correctly.

## 9. Insert one row

Reading does not change the database. An insert does, so it needs a transaction.

```python
from decimal import Decimal

query = text("""
    INSERT INTO products (name, category, price, quantity)
    VALUES (:name, :category, :price, :quantity)
    RETURNING id
""")

product = {
    "name": "USB Microphone",
    "category": "Audio",
    "price": Decimal("13500.00"),
    "quantity": 4,
}

with engine.begin() as connection:
    new_id = connection.execute(query, product).scalar_one()

print(f"Created product {new_id}")
```

`engine.begin()` starts a transaction. It commits when the block finishes successfully. If an error happens, it rolls the change back.

Use `Decimal` for money instead of Python `float`.

## 10. What about ORM?

SQLAlchemy has two main ways to work:

```text
SQLAlchemy Core  → write SQL and work with rows
SQLAlchemy ORM   → map tables to Python classes and objects
```

This course uses Core only. ORM needs more ideas such as models, relationships, and sessions. Those will be taught in the backend part.

## Your turn

Start with the provided `app.py`. Make one change at a time:

1. Run it without an argument. It should show Accessories products.
2. Run `python app.py Office`.
3. Change the selected columns to `id`, `name`, and `quantity`.
4. Change the sorting from price to name.
5. Verify the result with the same SQL in pgAdmin.

## Checkpoint

Explain:

1. what Psycopg does;
2. what the SQLAlchemy engine stores;
3. why we use a `with` block for a connection;
4. why values should be sent as bound parameters;
5. why an insert uses `engine.begin()`;
6. why ORM is not needed for this lesson.
