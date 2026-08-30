# 03 — How an Application Talks to a Database

We now know that a relational database organizes records in tables. But our Python application still needs a way to work with those tables.

In this lesson:

1. Understand the database server and database client.
2. Follow one request from the user to the database and back.
3. Understand what SQL and queries do.
4. Read our first simple query.

---

## 1. Start with a real action

A customer searches an online store for `Wireless Mouse`.

The customer does not open a database table. The customer uses the application.

```text
Customer enters "Wireless Mouse"
              ↓
Application sends a request
              ↓
Database searches product records
              ↓
Database returns matching records
              ↓
Application displays a product card
```

The application controls what the customer sees. The database manages stored data.

---

## 2. Database server

A **database server** is software that manages databases and responds to requests.

It can:

- find records;
- add records;
- change records;
- remove records;
- check rules before accepting data;
- return an error when a request is invalid.

We will use PostgreSQL as our database server.

Here, “server” mainly means the software listening for database requests and processing them. It does not only mean a physical computer.

---

## 3. Database client

A **database client** is a program that connects to a database server and sends requests.

It can be:

- a Python application;
- a backend API;
- a command-line program;
- a graphical database program.

```text
Client                               Server
------                               ------
Sends a request  ----------------->  Processes it
Shows the result <-----------------  Returns data or an error
```

In the store example:

```text
Store backend = database client
PostgreSQL    = database server
```

The browser is a client of the backend, while the backend is a client of the database. One program can be a server in one relationship and a client in another.

Keep the database relationship simple:

> The database client asks. The database server does the database work and answers.

---

## 4. What is SQL?

The application needs a clear way to tell the database what it wants.

**SQL** stands for Structured Query Language. It is used to work with relational databases.

```sql
SELECT * FROM products;
```

Read it from left to right:

```text
SELECT          get data
*               include all columns
FROM products   use the products table
```

Together it means:

> Get all columns from every row in the products table.

Do not memorize the syntax yet. Understand that SQL is a way to write a request the database can process.

---

## 5. What is a query?

A **query** is a request sent to a database. In normal database work, people often call a SQL statement a query.

The database processes it and returns:

- a result;
- a message describing what changed;
- or an error.

Suppose the table contains:

### products

| id | name | price | available |
|---:|---|---:|---|
| 1 | Wireless Mouse | 2500.00 | true |
| 2 | Laptop Stand | 4500.00 | true |
| 3 | USB-C Hub | 6200.00 | false |

When the client sends:

```sql
SELECT * FROM products;
```

the server returns all three rows.

---

## 6. Follow one complete request

### Step 1: User action

The customer searches for:

```text
Wireless Mouse
```

### Step 2: Application prepares a query

```sql
SELECT *
FROM products
WHERE name = 'Wireless Mouse';
```

For now, read `WHERE` as “only keep rows that match this condition.”

### Step 3: Database processes it

The server checks the `products` table and finds the matching row.

### Step 4: Database returns data

| id | name | price | available |
|---:|---|---:|---|
| 1 | Wireless Mouse | 2500.00 | true |

### Step 5: Application displays it

```text
Wireless Mouse
Rs. 2,500
In stock
[Add to cart]
```

The database did not design the page or button. It returned structured data. The application decided how to display it.

---

## 7. Four common data operations

An application can ask the database to:

| Letter | Action | Example |
|---|---|---|
| C | Create | Add a new order |
| R | Read | Show an existing order |
| U | Update | Change the order status |
| D | Delete | Remove a draft order |

Together these are called **CRUD**. We will write these operations in SQL later.

---

## 8. Errors are also responses

Suppose the table is `products`, but we send:

```sql
SELECT * FROM product;
```

The server cannot find a table named `product`, so it returns an error. This tells us that the request reached the server, the server tried to process it, and something in it was invalid.

Database errors are useful. Read them before changing anything.

## Your turn

### Exercise 1 — Put the request in order

```text
The database returns course records.
The student clicks My Courses.
The application displays course cards.
The application sends a query.
The database finds the student's courses.
```

<details><summary>Show answer</summary>

1. The student clicks My Courses.
2. The application sends a query.
3. The database finds the student's courses.
4. The database returns course records.
5. The application displays course cards.

</details>

### Exercise 2 — Client or server?

| Job | Client or server? |
|---|---|
| Sends a SQL query | ? |
| Searches a table | ? |
| Returns matching rows | ? |
| Displays the result | ? |
| Rejects an invalid query | ? |

<details><summary>Show answer</summary>

| Job | Answer |
|---|---|
| Sends a SQL query | Client |
| Searches a table | Server |
| Returns matching rows | Server |
| Displays the result | Client/application |
| Rejects an invalid query | Server |

</details>

### Exercise 3 — Read SQL

Explain this in plain English:

```sql
SELECT * FROM students;
```

<details><summary>Show answer</summary>

Get all columns from every row in the `students` table.

</details>

### Exercise 4 — Identify CRUD

```text
Register a new user
Show a user's profile
Change a delivery address
Remove an unfinished draft
```

<details><summary>Show answer</summary>

```text
Register a new user        → Create
Show a user's profile      → Read
Change a delivery address  → Update
Remove an unfinished draft → Delete
```

</details>

## Checkpoint

Explain:

1. What is a database server?
2. What is a database client?
3. What is SQL used for?
4. What is a query?
5. What can a server return after processing a query?
6. What do C, R, U, and D mean?

