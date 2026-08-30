# 02 — Tables, Rows and Columns

In the previous lesson, we saw why an application needs permanent storage. Now we need to organize the stored data.

A relational database mainly organizes data in **tables**.

In this lesson:

1. Turn Python records into a table.
2. Understand tables, rows, columns, and values.
3. Decide what one row represents.
4. See why one table should have one clear subject.

---

## 1. From dictionaries to a table

```python
students = [
    {"id": 1, "name": "Ali Khan", "email": "ali@example.com", "active": True},
    {"id": 2, "name": "Sara Ahmed", "email": "sara@example.com", "active": True},
    {"id": 3, "name": "Hamza Noor", "email": "hamza@example.com", "active": False},
]
```

The same records can be shown as a table:

### students

| id | name | email | active |
|---:|---|---|---|
| 1 | Ali Khan | ali@example.com | true |
| 2 | Sara Ahmed | sara@example.com | true |
| 3 | Hamza Noor | hamza@example.com | false |

The data did not change. Its structure is now easier to see.

---

## 2. Table

The complete structure above is a **table** named `students`. A table stores records about one kind of thing.

```text
products table      → products
orders table        → orders
appointments table  → appointments
messages table      → messages
```

The table name should tell us what kind of records it contains.

---

## 3. Rows

Each horizontal line of data is a **row**, also called a **record**.

```text
2 | Sara Ahmed | sara@example.com | true
```

This row represents one student.

```text
students table → one row is one student
products table → one row is one product
orders table   → one row is one order
```

One of the first table-design questions is:

> What does one row represent?

If we cannot answer clearly, the table probably mixes different things.

---

## 4. Columns

Each vertical part is a **column**. A column describes one property of the thing stored in the table.

| Column | What it stores |
|---|---|
| `id` | A number that identifies the student |
| `name` | The student's name |
| `email` | The student's email |
| `active` | Whether the student is active |

Every row follows the same column structure.

```text
                    columns
          ┌────────────┴─────────────┐
          id   name       email       active
row  →    1    Ali Khan   ali@...     true
row  →    2    Sara       sara@...    true
```

---

## 5. Values

A **value** is one piece of data at the meeting point of a row and column.

In Sara's row:

```text
name column   → Sara Ahmed
email column  → sara@example.com
active column → true
```

`sara@example.com` is one value, not the complete record.

### Check it now

### products

| id | name | price | available |
|---:|---|---:|---|
| 1 | Wireless Mouse | 2500.00 | true |
| 2 | Laptop Stand | 4500.00 | true |
| 3 | USB-C Hub | 6200.00 | false |

Answer:

1. What is the table name?
2. How many rows are present?
3. What does one row represent?
4. How many columns are present?
5. What is the `price` value in the second row?

<details><summary>Show answer</summary>

1. `products`
2. Three rows
3. One product
4. Four columns
5. `4500.00`

</details>

---

## 6. Why do we need an ID?

Two people may have the same name:

| id | name | email |
|---:|---|---|
| 17 | Muhammad Ali | ali17@example.com |
| 42 | Muhammad Ali | ali42@example.com |

“Change Muhammad Ali's email” is unclear. The `id` identifies the exact row:

```text
student 17 → first Muhammad Ali
student 42 → second Muhammad Ali
```

Names, phone numbers, and addresses can change. An ID identifies the record itself. We will properly learn primary keys later.

---

## 7. One clear subject

Look at this table:

| student_name | student_email | course | teacher | teacher_phone |
|---|---|---|---|---|
| Ali Khan | ali@example.com | Python | Zain | 0300-1111111 |
| Sara Ahmed | sara@example.com | Python | Zain | 0300-1111111 |
| Hamza Noor | hamza@example.com | SQL | Ayesha | 0300-2222222 |

What does one row represent: a student, a course, or a teacher?

The table mixes three different things. Zain's phone number is repeated. If it changes, every repeated copy must be found and changed.

A clearer design separates them:

```text
students
courses
teachers
```

Later we will connect the tables. For now:

> A table should have one clear subject.

---

## 8. Relational database

A **relational database** stores data in tables, and those tables can be connected using identifiers.

```text
students      courses      enrolments
--------      -------      ----------
Ali           Python       Ali joined Python
Sara          SQL          Sara joined SQL
```

We do not put all application data into one giant table. We keep clear tables and represent the relationships between them.

## Your turn

### Exercise 1 — Name the parts

### appointments

| id | patient_name | appointment_date | confirmed |
|---:|---|---|---|
| 1 | Ayesha Khan | 2026-09-02 | true |
| 2 | Bilal Ahmed | 2026-09-03 | false |

Write the table name, what one row represents, all column names, the second patient's name, and the first row's `confirmed` value.

<details><summary>Show answer</summary>

- Table: `appointments`
- One row: one appointment
- Columns: `id`, `patient_name`, `appointment_date`, `confirmed`
- Second patient: `Bilal Ahmed`
- First `confirmed` value: `true`

</details>

### Exercise 2 — Separate the columns

Place each column in either `customers` or `products`:

```text
name, email, delivery_address, product_name, price, available_quantity
```

<details><summary>Show answer</summary>

```text
customers → name, email, delivery_address
products  → product_name, price, available_quantity
```

</details>

### Exercise 3 — Make a table

Create a `movies` table containing `id`, `title`, `release_year`, `duration_minutes`, and `available`. Add three real movies. Then point to one row, one column, and one value.

## Checkpoint

Explain:

1. What is a table?
2. What is the difference between a row and column?
3. What is a value?
4. Why is an ID useful?
5. Why should a table have one clear subject?

