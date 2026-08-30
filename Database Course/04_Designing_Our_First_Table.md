# 04 — Designing Our First Table

We know what tables, rows, and columns are. Now we will take a real requirement and decide what a table should contain.

We are not writing table-creation SQL yet. First, we need to understand the data.

In this lesson:

1. Read an application requirement.
2. Decide what one row represents.
3. Choose useful columns.
4. Choose the kind of value each column holds.
5. Handle optional and missing values.

---

## 1. The requirement

A small electronics store wants to keep its products in an application.

For each product, it needs:

- product name;
- description;
- selling price;
- available quantity;
- whether the product is active;
- when the product was added.

First find the main thing being stored:

```text
Main thing: product
Table: products
One row: one product
```

---

## 2. Turn the requirement into columns

| Requirement | Column name |
|---|---|
| Stable identifier | `id` |
| Product name | `name` |
| Product description | `description` |
| Selling price | `price` |
| Available quantity | `quantity` |
| Whether it is active | `active` |
| When it was added | `added_at` |

### products

| id | name | description | price | quantity | active | added_at |
|---:|---|---|---:|---:|---|---|
| 1 | Wireless Mouse | Silent wireless mouse | 2500.00 | 12 | true | 2026-08-20 10:30 |
| 2 | Laptop Stand | Adjustable aluminium stand | 4500.00 | 5 | true | 2026-08-21 14:15 |
| 3 | USB-C Hub | Six-port USB-C hub | 6200.00 | 0 | false | 2026-08-22 09:00 |

---

## 3. Data types

A database needs to know what kind of data belongs in each column. This is its **data type**.

We will use exact SQL type names later. Start with the main categories.

### Text

Words and sentences:

```text
Wireless Mouse
Silent wireless mouse
ali@example.com
```

### Whole number

Counts and identifiers:

```text
1
12
500
```

### Decimal number

Values that can have a decimal part:

```text
2500.00
99.50
4.75
```

### Boolean

Values with two states:

```text
true / false
```

Examples include `active`, `paid`, `available`, and `verified`.

### Date and time

Values that record when something happened:

```text
2026-08-22
2026-08-22 14:30
```

---

## 4. Types in the products table

| Column | Example | Category | Why |
|---|---|---|---|
| `id` | `1` | Whole number | Identifies the row |
| `name` | `Wireless Mouse` | Text | Contains words |
| `description` | `Silent wireless mouse` | Text | Contains a sentence |
| `price` | `2500.00` | Decimal | May have a decimal part |
| `quantity` | `12` | Whole number | Counts complete items |
| `active` | `true` | Boolean | Active or inactive |
| `added_at` | `2026-08-20 10:30` | Date and time | Records when it was added |

Types keep values consistent. If `price` is numeric, we can calculate `price × quantity`. If it contains `very expensive`, calculations cannot work.

---

## 5. Clear column names

Compare:

```text
n       vs name
p       vs price
status  vs payment_status
date    vs added_at
```

Names such as `n` save almost nothing and make the table difficult to read. Names such as `status` may be too vague if the table contains several statuses.

Use a name that tells us what the value means.

---

## 6. Required, optional, and missing values

A product should not exist without a name or price:

```text
name  → required
price → required
```

A description may be optional. When no value is present, a relational database can store `NULL`.

| id | name | description | price |
|---:|---|---|---:|
| 4 | HDMI Cable | NULL | 1200.00 |

```text
0     → a numeric value is present and it is zero
''    → text is present but it is empty
NULL  → no value is present
```

We will later create database rules for required columns.

---

## 7. Invalid data

| name | price | quantity | active |
|---|---:|---:|---|
| Wireless Mouse | 2500.00 | 12 | true |
| Laptop Stand | -4500.00 | 5 | true |
| USB-C Hub | 6200.00 | -3 | sometimes |

Problems:

- price should not be negative;
- available quantity should not be negative;
- `active` should contain only `true` or `false`.

A good table design not only stores values. It also describes which values are valid. We will create those rules using SQL later.

---

## 8. Test the design with real questions

The store may ask:

- Which products are active?
- Which products are out of stock?
- What is the price of the Wireless Mouse?
- Which products were added this week?
- How many units of each product are available?

Check every question against the columns. Without `quantity`, for example, we cannot find products that are out of stock.

## Your turn

### Exercise 1 — Choose data categories

| Value | Data category |
|---|---|
| Customer name | ? |
| Product price | ? |
| Number of items | ? |
| Payment completed | ? |
| Date of birth | ? |
| Message sent at | ? |

<details><summary>Show answer</summary>

| Value | Data category |
|---|---|
| Customer name | Text |
| Product price | Decimal number |
| Number of items | Whole number |
| Payment completed | Boolean |
| Date of birth | Date |
| Message sent at | Date and time |

</details>

### Exercise 2 — Design a books table

A bookshop needs to store title, author, price, available copies, publication date, and whether the book is active.

Create the table name, one-row meaning, columns, data categories, and three real records.

<details><summary>Show possible design</summary>

Table: `books`  
One row: one book

| Column | Category |
|---|---|
| `id` | Whole number |
| `title` | Text |
| `author_name` | Text |
| `price` | Decimal number |
| `available_copies` | Whole number |
| `publication_date` | Date |
| `active` | Boolean |

| id | title | author_name | price | available_copies | publication_date | active |
|---:|---|---|---:|---:|---|---|
| 1 | Atomic Habits | James Clear | 3200.00 | 3 | 2018-10-16 | true |
| 2 | The Hobbit | J. R. R. Tolkien | 2500.00 | 0 | 1937-09-21 | true |
| 3 | Clean Code | Robert C. Martin | 5500.00 | 2 | 2008-08-01 | true |

</details>

### Exercise 3 — Find invalid values

```text
price = "cheap"
quantity = -8
active = "maybe"
added_at = "some time last week"
```

<details><summary>Show answer</summary>

- `price` should be numeric.
- a stock quantity should not be negative;
- `active` should be true or false;
- `added_at` should use a consistent date/time value.

</details>

### Exercise 4 — Can the table answer it?

Our columns are:

```text
id, name, description, price, quantity, active, added_at
```

Can the table answer these questions? If not, what is missing?

1. Which products are out of stock?
2. Who supplied each product?
3. When was each product added?
4. What is the weight of each product?

<details><summary>Show answer</summary>

1. Yes, using `quantity`.
2. No, supplier information is missing.
3. Yes, using `added_at`.
4. No, weight is missing.

</details>

## Small assignment — Gym members

A gym needs each member's full name, email, phone number, date of birth, joining date, and active status.

Create:

1. the table name;
2. what one row represents;
3. suitable column names;
4. a category for each column;
5. five realistic records, including one missing phone number;
6. four questions the gym should be able to ask from this data.

Create the first version yourself. Then use AI to review it. Accept a change only when you can explain why it improves the table.

## Checkpoint

Before writing table-creation SQL, you should be able to:

1. turn a small requirement into a table;
2. explain what one row represents;
3. choose clear column names;
4. choose suitable data categories;
5. explain `NULL`, zero, and empty text;
6. identify invalid values;
7. test whether a table can answer a real question.

