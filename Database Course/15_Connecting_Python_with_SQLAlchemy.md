# 15 — Connecting Python with SQLAlchemy

We have worked with the database through pgAdmin. Now a Python application will connect to the same `shop` database.

We will use:

- **SQLAlchemy** to represent tables and write database operations in Python;
- **Psycopg** as the driver that carries those operations to PostgreSQL;
- **python-dotenv** to load the database URL from a local `.env` file.

```text
Python code
    ↓
SQLAlchemy
    ↓
Psycopg driver
    ↓
PostgreSQL
```

The complete runnable example is in [sqlalchemy_app](sqlalchemy_app/README.md).

## 1. Create the environment

Open a terminal in `Database Course/sqlalchemy_app`:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Copy `.env.example` to `.env`, then replace the password:

```text
DATABASE_URL=postgresql+psycopg://postgres:your_password@localhost:5432/shop
```

Do not commit `.env`. It contains a password.

## 2. The Engine

```python
from sqlalchemy import create_engine

engine = create_engine(database_url)
```

The SQLAlchemy `Engine` knows how to reach the database. It also manages reusable connections.

Creating the engine does not immediately run a query. SQLAlchemy gets a connection when work begins.

## 3. Map a class to a table

```python
class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    category: Mapped[str] = mapped_column(String(50))
    price: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    quantity: Mapped[int]
    active: Mapped[bool]
```

This does not turn PostgreSQL into Python storage. The data still lives in PostgreSQL. The class maps Python objects to table rows.

```text
Product object              products row
--------------              ------------
product.id          <---->  id
product.name        <---->  name
product.price       <---->  price
product.quantity    <---->  quantity
```

## 4. Session

A `Session` is the working conversation with the database.

```python
with SessionFactory() as session:
    products = session.scalars(select(Product)).all()
```

The `with` block closes the session when the work is finished.

## 5. Read records

```python
statement = (
    select(Product)
    .where(Product.active.is_(True))
    .order_by(Product.price)
)

with SessionFactory() as session:
    products = session.scalars(statement).all()
```

The idea is the same as SQL:

```sql
SELECT *
FROM products
WHERE active = TRUE
ORDER BY price;
```

## 6. Add a record

Use `Decimal` for money, not Python `float`:

```python
product = Product(
    name="USB Microphone",
    category="Audio",
    price=Decimal("13500.00"),
    quantity=4,
)

with SessionFactory.begin() as session:
    session.add(product)
```

The `begin()` context commits when the block succeeds and rolls back if an error occurs.

## 7. Update one record

```python
with SessionFactory.begin() as session:
    product = session.get(Product, product_id)

    if product is None:
        raise ValueError(f"Product {product_id} was not found")

    product.quantity = new_quantity
```

`session.get(Product, product_id)` finds a row by primary key.

## 8. Delete one record

```python
with SessionFactory.begin() as session:
    product = session.get(Product, product_id)

    if product is None:
        raise ValueError(f"Product {product_id} was not found")

    session.delete(product)
```

## 9. SQL is still important

SQLAlchemy does not replace database knowledge. It builds SQL and maps results to Python objects. We still need to understand:

- tables and columns;
- primary and foreign keys;
- filtering and ordering;
- joins;
- transactions;
- database constraints.

## Your turn

Use the provided application to:

1. list active products;
2. add one product;
3. run the list command again;
4. change its quantity;
5. verify the change in pgAdmin;
6. delete the test product.

Then add a Python function:

```python
def find_products_by_category(category: str) -> list[Product]:
    ...
```

<details><summary>Show possible solution</summary>

```python
def find_products_by_category(category: str) -> list[Product]:
    statement = (
        select(Product)
        .where(Product.category == category)
        .order_by(Product.name)
    )

    with SessionFactory() as session:
        return list(session.scalars(statement))
```

</details>

## Checkpoint

Explain the role of:

1. PostgreSQL;
2. Psycopg;
3. SQLAlchemy Engine;
4. SQLAlchemy model;
5. SQLAlchemy Session;
6. `commit` and `rollback`.

## Official documentation

- SQLAlchemy Unified Tutorial: <https://docs.sqlalchemy.org/en/20/tutorial/>
- SQLAlchemy PostgreSQL dialect: <https://docs.sqlalchemy.org/en/20/dialects/postgresql.html>
- Psycopg installation: <https://www.psycopg.org/psycopg3/docs/basic/install.html>
