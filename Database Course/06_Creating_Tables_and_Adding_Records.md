# 06 — Creating Tables and Adding Records

Our `shop` database is empty. We will now create its first table and add real records.

In this lesson:

1. Create a table with `CREATE TABLE`.
2. Use common SQL data types.
3. Add rows with `INSERT`.
4. inspect the table in pgAdmin.

## 1. Create the products table

Open the Query Tool for the `shop` database and run:

```sql
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    quantity INTEGER NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Read it one column at a time:

| Part | Meaning |
|---|---|
| `CREATE TABLE products` | Create a table named `products` |
| `id INTEGER` | Store a whole number in `id` |
| `GENERATED ... AS IDENTITY` | Generate the next ID automatically |
| `VARCHAR(100)` | Store text up to 100 characters |
| `NUMERIC(10, 2)` | Store a decimal number with two decimal places |
| `BOOLEAN` | Store `TRUE` or `FALSE` |
| `TIMESTAMP` | Store a date and time |
| `NOT NULL` | A value is required |
| `DEFAULT` | Use this value when none is supplied |

Every SQL statement ends with a semicolon.

## 2. See the table in pgAdmin

Refresh the object browser, then open:

```text
shop
└── Schemas
    └── public
        └── Tables
            └── products
```

`public` is the default schema. A schema is a named area that contains tables and other database objects. We will use `public` without writing its name every time.

## 3. Insert one record

```sql
INSERT INTO products (name, category, price, quantity)
VALUES ('Wireless Mouse', 'Accessories', 2500.00, 12);
```

The column list and value list match by position:

```text
name             → Wireless Mouse
category         → Accessories
price            → 2500.00
quantity         → 12
```

We did not supply `id`, `active`, or `added_at`. PostgreSQL creates the ID and uses the default values.

## 4. Insert several records

```sql
INSERT INTO products (name, category, price, quantity, active)
VALUES
    ('Laptop Stand', 'Accessories', 4500.00, 5, TRUE),
    ('USB-C Hub', 'Accessories', 6200.00, 0, TRUE),
    ('Mechanical Keyboard', 'Keyboards', 11500.00, 7, TRUE),
    ('Webcam', 'Cameras', 8000.00, 3, TRUE),
    ('Old Keyboard', 'Keyboards', 1800.00, 0, FALSE),
    ('Desk Lamp', 'Office', 3200.00, 8, TRUE),
    ('Notebook Pack', 'Stationery', 650.00, 25, TRUE);
```

View the rows:

```sql
SELECT * FROM products;
```

## 5. SQL text uses single quotes

```sql
'Wireless Mouse'  -- text
2500.00           -- number
TRUE              -- boolean
```

SQL text uses single quotes. Do not write numbers or booleans as quoted text when the column expects a number or boolean.

## 6. Let the database reject bad data

Try each statement separately:

```sql
INSERT INTO products (category, price, quantity)
VALUES ('Accessories', 1500.00, 5);
```

This fails because `name` is required.

```sql
INSERT INTO products (name, category, price, quantity)
VALUES ('Broken Example', 'Test', 'cheap', 2);
```

This fails because `price` expects a number.

The failed records are not added.

## Your turn

Add these products without supplying their IDs:

| name | category | price | quantity | active |
|---|---|---:|---:|---|
| Monitor Arm | Office | 9500.00 | 4 | true |
| HDMI Cable | Accessories | 1200.00 | 15 | true |
| Discontinued Mouse Pad | Accessories | 500.00 | 0 | false |

<details><summary>Show solution</summary>

```sql
INSERT INTO products (name, category, price, quantity, active)
VALUES
    ('Monitor Arm', 'Office', 9500.00, 4, TRUE),
    ('HDMI Cable', 'Accessories', 1200.00, 15, TRUE),
    ('Discontinued Mouse Pad', 'Accessories', 500.00, 0, FALSE);
```

</details>

## Checkpoint

You should now be able to explain:

1. what `CREATE TABLE` does;
2. why every column has a data type;
3. what `NOT NULL` and `DEFAULT` do;
4. how the columns and values in an `INSERT` match;
5. why we do not manually provide an identity ID.

