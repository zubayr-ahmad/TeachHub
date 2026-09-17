# 11 — Primary Keys and Constraints

Our table has an `id`, but we have not yet told the database that it is the official identifier. We will now add rules that protect the data.

## 1. Primary key

A **primary key** is a column, or combination of columns, that uniquely identifies each row.

```text
id = 1 → exactly one product
id = 2 → exactly one product
```

A primary key:

- cannot contain `NULL`;
- cannot contain duplicates;
- should remain stable.

Add it to the existing table:

```sql
ALTER TABLE products
ADD PRIMARY KEY (id);
```

When creating a new table, write it directly:

```sql
CREATE TABLE customers (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(30),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## 2. Why not use a name as the key?

Names are not reliable identifiers:

- two customers can have the same name;
- a person's name can change;
- names may be written differently.

Email may be unique, but it can also change. We use an internal ID as the primary key and a separate uniqueness rule for email.

## 3. UNIQUE

```sql
email VARCHAR(255) NOT NULL UNIQUE
```

This prevents two customers from using the same email.

Try these separately:

```sql
INSERT INTO customers (full_name, email)
VALUES ('Demo Customer', 'unique-demo@example.com');

INSERT INTO customers (full_name, email)
VALUES ('Another Customer', 'unique-demo@example.com');
```

The second statement fails because the email already exists.

Remove the demonstration record before continuing:

```sql
DELETE FROM customers
WHERE email = 'unique-demo@example.com';
```

## 4. CHECK

Add rules to `products`:

```sql
ALTER TABLE products
ADD CONSTRAINT products_price_non_negative CHECK (price >= 0),
ADD CONSTRAINT products_quantity_non_negative CHECK (quantity >= 0);
```

Now negative values are rejected.

Constraint names such as `products_price_non_negative` make error messages easier to understand.

## 5. DEFAULT and NOT NULL

```sql
active BOOLEAN NOT NULL DEFAULT TRUE
```

- `NOT NULL` says a value must exist.
- `DEFAULT TRUE` supplies the value when the insert leaves it out.

A default does not stop us from explicitly inserting `FALSE`.

## 6. Add sample customers

```sql
INSERT INTO customers (full_name, email, phone)
VALUES
    ('Ali Khan', 'ali@example.com', '0300-1111111'),
    ('Sara Ahmed', 'sara@example.com', '0300-2222222'),
    ('Hamza Noor', 'hamza@example.com', NULL),
    ('Ayesha Malik', 'ayesha@example.com', '0300-4444444');
```

## Your turn

Design a `categories` table with:

- an automatic integer primary key;
- a required category name;
- no duplicate category names;
- an active value that defaults to true.

<details><summary>Show solution</summary>

```sql
CREATE TABLE categories (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    active BOOLEAN NOT NULL DEFAULT TRUE
);
```

</details>

## Checkpoint

Explain what invalid data each constraint prevents:

- `PRIMARY KEY`;
- `UNIQUE`;
- `NOT NULL`;
- `CHECK`;
- `DEFAULT`.
