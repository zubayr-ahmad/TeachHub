# 13 — Joining Tables

The `orders` table stores a customer ID:

```text
orders.customer_id = 2
```

But a person reading the order wants the customer's name. That name is stored in `customers`.

A **join** connects related rows from different tables.

This lesson starts with `INNER JOIN`. The next lesson adds joins that keep unmatched rows.

## 1. Prepare the same data for everyone

First remove the old practice rows and reset the generated IDs:

```sql
TRUNCATE TABLE order_items, orders, customers, products
RESTART IDENTITY CASCADE;
```

Run this only in the practice `shop` database.

Insert four customers:

```sql
INSERT INTO customers (full_name, email, phone)
VALUES
    ('Ali Khan', 'ali@example.com', '0300-1111111'),
    ('Sara Ahmed', 'sara@example.com', '0300-2222222'),
    ('Hamza Noor', 'hamza@example.com', NULL),
    ('Ayesha Malik', 'ayesha@example.com', '0300-4444444');
```

Insert six products:

```sql
INSERT INTO products (name, category, price, quantity, active)
VALUES
    ('Wireless Mouse', 'Accessories', 2500.00, 12, TRUE),
    ('Laptop Stand', 'Accessories', 4500.00, 5, TRUE),
    ('Mechanical Keyboard', 'Keyboards', 11500.00, 7, TRUE),
    ('Webcam', 'Cameras', 8000.00, 3, TRUE),
    ('Desk Lamp', 'Office', 3200.00, 8, TRUE),
    ('HDMI Cable', 'Accessories', 1200.00, 15, TRUE);
```

Insert four orders:

```sql
INSERT INTO orders (customer_id, status, ordered_at)
VALUES
    (1, 'paid', '2026-08-24 10:00'),
    (1, 'shipped', '2026-08-26 15:30'),
    (2, 'pending', '2026-08-28 09:15'),
    (3, 'cancelled', '2026-08-28 12:00');
```

Insert products into the first three orders:

```sql
INSERT INTO order_items (order_id, product_id, quantity, unit_price)
VALUES
    (1, 1, 2, 2500.00),
    (1, 2, 1, 4500.00),
    (2, 3, 1, 11500.00),
    (3, 4, 1, 8000.00);
```

We deliberately left some gaps:

- Ayesha has no order.
- Order 4 has no items.
- Desk Lamp and HDMI Cable have not been ordered.

We will use these gaps in lesson 14.

## 2. Look at both tables separately

Run:

```sql
SELECT id, full_name
FROM customers
ORDER BY id;
```

```text
1  Ali Khan
2  Sara Ahmed
3  Hamza Noor
4  Ayesha Malik
```

Then run:

```sql
SELECT id, customer_id, status
FROM orders
ORDER BY id;
```

```text
1  1  paid
2  1  shipped
3  2  pending
4  3  cancelled
```

Order 3 contains `customer_id = 2`. The customer table tells us that customer 2 is Sara Ahmed.

## 3. Write the first INNER JOIN

Start from `orders` and connect each order to its customer:

```sql
SELECT
    orders.id AS order_id,
    customers.full_name,
    orders.status
FROM orders
INNER JOIN customers
    ON customers.id = orders.customer_id
ORDER BY orders.id;
```

Read the `ON` line like this:

```text
Match customers.id with orders.customer_id
```

The result is:

```text
order_id  full_name    status
--------  -----------  ---------
1         Ali Khan     paid
2         Ali Khan     shipped
3         Sara Ahmed   pending
4         Hamza Noor   cancelled
```

Ali appears twice because Ali has two matching orders.

An inner join keeps rows that match on both sides. Ayesha does not appear because she has no order.

`JOIN` and `INNER JOIN` mean the same thing.

## 4. Use table aliases

Long table names make larger queries difficult to read. Give each table a short name:

```sql
SELECT
    o.id AS order_id,
    c.full_name,
    o.status
FROM orders AS o
JOIN customers AS c
    ON c.id = o.customer_id
ORDER BY o.id;
```

```text
o means orders
c means customers
```

The result does not change. Aliases only make the query shorter.

## 5. Join orders with order items

First inspect the order items:

```sql
SELECT order_id, product_id, quantity
FROM order_items
ORDER BY order_id;
```

Now connect them to orders:

```sql
SELECT
    o.id AS order_id,
    o.status,
    oi.product_id,
    oi.quantity
FROM orders AS o
JOIN order_items AS oi
    ON oi.order_id = o.id
ORDER BY o.id;
```

Order 1 appears twice because it contains two products. Order 4 does not appear because it has no items.

## 6. Join more than two tables

We want this path:

```text
customers ← orders → order_items → products
```

Add one join for each connection:

```sql
SELECT
    o.id AS order_id,
    c.full_name AS customer,
    p.name AS product,
    oi.quantity,
    oi.unit_price,
    oi.quantity * oi.unit_price AS line_total
FROM orders AS o
JOIN customers AS c
    ON c.id = o.customer_id
JOIN order_items AS oi
    ON oi.order_id = o.id
JOIN products AS p
    ON p.id = oi.product_id
ORDER BY o.id, p.name;
```

Do not read all four tables at once. Read one `JOIN` and its `ON` condition, then move to the next join.

## Your turn

Write and run one query at a time:

1. Show every order with the customer name.
2. Show every order item with the product name.
3. Show the customer, product, quantity, and line total for every order item.

<details><summary>Show solution</summary>

```sql
SELECT o.id, c.full_name, o.status
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id;

SELECT oi.order_id, p.name, oi.quantity
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id;

SELECT
    c.full_name,
    p.name,
    oi.quantity,
    oi.quantity * oi.unit_price AS line_total
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
JOIN order_items AS oi ON oi.order_id = o.id
JOIN products AS p ON p.id = oi.product_id;
```

</details>

## Checkpoint

Explain:

1. what a join does;
2. what the `ON` condition does;
3. why Ali appears twice;
4. why order 4 disappears when orders are joined with order items;
5. how aliases make a query easier to read.

