# 01 — Why Do We Need a Database?

We already know how to store data in Python:

```python
students = [
    {"name": "Ali Khan", "email": "ali@example.com"},
    {"name": "Sara Ahmed", "email": "sara@example.com"},
]
```

We can search this list, add another dictionary, or change an existing one. So why do we need a database?

In this lesson:

1. See what happens to data stored in Python memory.
2. Save the same data in a file and find the new problems.
3. Understand the actual job of a database.
4. Find the data inside a real application.

---

## 1. Data in memory

Run this program:

```python
students = []

name = input("Student name: ")
email = input("Student email: ")

students.append({"name": name, "email": email})
print(students)
```

Enter one student. The record appears in the list.

Now stop the program and run it again.

### Stop and answer

Where is the student entered during the first run?

The student is gone. The list lived in the computer's **memory**, and the program created a new empty list when it started again.

```text
Program starts  → list is created
Program runs    → values exist in memory
Program stops   → those values are lost
```

Memory is useful for values needed while a program runs. It is not permanent storage.

Data that remains after a program stops is called **persistent data**.

Examples:

- a user account;
- a completed order;
- a sent message;
- course progress;
- an appointment;
- a payment.

If a messaging application forgot every message whenever it closed, it would not be useful.

---

## 2. Why not use a file?

We can save the list in a JSON file:

```json
[
  {"name": "Ali Khan", "email": "ali@example.com"},
  {"name": "Sara Ahmed", "email": "sara@example.com"}
]
```

This is fine for a small script. Now imagine a learning platform with 100,000 students. It needs to:

- find one student by email;
- prevent two accounts from using the same email;
- change one student's details;
- enrol students in courses;
- allow many users to work at the same time;
- keep data correct if one operation fails halfway.

With files, we must build the logic for these jobs ourselves. A database system already gives us tools for managing stored records.

### Think before continuing

If the JSON file contains 100,000 records, what must Python do to find `sara@example.com`?

It must open the file, load its data, and search the records. It must also carefully rewrite the data when anything changes.

---

## 3. What is a database?

A **database** is an organized collection of stored data.

A **database system** is software that manages that data. It helps us:

- add records;
- find records;
- change records;
- remove records;
- apply rules to records;
- allow applications to share the data safely.

Keep this meaning in mind:

> A database keeps an application's data and helps the application work with it.

The database is not the complete application:

| Application code | Database |
|---|---|
| Shows a signup form | Stores the user |
| Calculates the cart total | Stores the order |
| Displays course lessons | Stores courses and lessons |
| Sends a message | Stores the message |

---

## 4. Find the data in a real application

One online-store order may contain:

```text
Order number: 5012
Customer: Sara Ahmed
Total: 8,500
Status: Shipped
Placed at: 2026-08-28 11:30
```

Each value is a piece of **data**. Together they describe one order.

The store also needs information about different things:

```text
Customers
Products
Orders
Payments
Delivery addresses
```

These things are connected: a customer places an order, an order contains products, and a payment belongs to an order. We will learn how to represent those connections later.

---

## 5. What should be saved?

Suppose the store temporarily calculates a discounted price:

```python
discounted_price = price - (price * discount / 100)
```

It may calculate this again whenever needed. But it must remember the product's original information:

```text
Product name
Original price
Available quantity
Description
```

Not every value needs permanent storage. Ask:

> Must the application remember this value later?

## Your turn

### Exercise 1 — Temporary or stored?

| Value | Temporary or stored? |
|---|---|
| A loop counter | ? |
| A customer's delivery address | ? |
| A calculator result | ? |
| A completed order | ? |
| A user account | ? |
| A debugging message | ? |

<details><summary>Show answer</summary>

| Value | Answer |
|---|---|
| Loop counter | Temporary |
| Delivery address | Stored |
| Calculator result | Usually temporary |
| Completed order | Stored |
| User account | Stored |
| Debugging message | Temporary |

The answer can depend on the application. The important question is whether it must remember the value later.

</details>

### Exercise 2 — Find the data

Write at least two pieces of data for each part of a food delivery application:

| Thing | Data it may contain |
|---|---|
| Customer | |
| Restaurant | |
| Menu item | |
| Order | |
| Driver | |

<details><summary>Show possible answer</summary>

| Thing | Data it may contain |
|---|---|
| Customer | name, phone number, address |
| Restaurant | name, location, opening time |
| Menu item | name, price, availability |
| Order | order time, total, status |
| Driver | name, phone number, current status |

</details>

### Exercise 3 — Explain the problem

A Python program keeps all orders in a list. Give two problems that occur when the program closes or when many customers use it.

<details><summary>Show possible answer</summary>

The orders disappear when the program closes because the list is only in memory. It is also difficult to let many users read and change the same data safely.

</details>

## Checkpoint

Explain these in your own words:

1. What is persistent data?
2. Why is a Python list not enough for permanent application records?
3. What is the job of a database?
4. Give three examples of stored data from an application you use.

