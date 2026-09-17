# 13 — Joining Tables

The `orders` table stores `customer_id`, but a person reading an order usually wants the customer's name.

The data is split correctly across two tables:

```text
orders.customer_id = 2
customers.id       = 2
```

A **JOIN** combines related rows in a query result.

## 1. INNER JOIN

```sql
SELECT
    orders.id AS order_id,
    customers.full_name AS customer,
    orders.status,
    orders.ordered_at
FROM orders
JOIN customers
    ON customers.id = orders.customer_id;
```

Read the important line:

```text
customers.id = orders.customer_id
```

That is how the database decides which customer row belongs with each order row.

```text
customers                    orders
id  full_name                id  customer_id
1   Ali Khan       <------   1   1
1   Ali Khan       <------   2   1
2   Sara Ahmed     <------   3   2
```

`JOIN` means `INNER JOIN` here. It returns only rows that find a match on both sides.

## 2. Use short table aliases

```sql
SELECT
    o.id AS order_id,
    c.full_name AS customer,
    o.status,
    o.ordered_at
FROM orders AS o
JOIN customers AS c
    ON c.id = o.customer_id;
```

`o` and `c` make the query shorter. Use small, obvious aliases.

## 3. Join more than two tables

Show the products inside each order:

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

Follow the path one join at a time:

```text
customers ← orders ← order_items → products
```

Do not try to understand all four tables at once. Start from `orders`, connect its customer, then its items, then each item's product.

## 4. LEFT JOIN

An inner join leaves out customers who have no orders. To include every customer, use `LEFT JOIN`:

```sql
SELECT
    c.id,
    c.full_name,
    o.id AS order_id,
    o.status
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY c.id;
```

```text
INNER JOIN → only matching rows
LEFT JOIN  → every left-side row, plus matches from the right
```

For a customer without an order, the order columns contain `NULL`.

## 5. Find rows without a match

Find customers who have never placed an order:

```sql
SELECT c.id, c.full_name
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.id IS NULL;
```

## Your turn

Write queries that show:

1. each order ID with customer name and status;
2. every order item with product name, quantity, and unit price;
3. every customer, including customers with no orders;
4. products that have never appeared in an order item.

<details><summary>Show solution</summary>

```sql
SELECT o.id, c.full_name, o.status
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id;

SELECT oi.order_id, p.name, oi.quantity, oi.unit_price
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id;

SELECT c.full_name, o.id AS order_id
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id;

SELECT p.id, p.name
FROM products AS p
LEFT JOIN order_items AS oi ON oi.product_id = p.id
WHERE oi.product_id IS NULL;
```

</details>

## Checkpoint

Explain:

1. what the `ON` condition does;
2. the difference between `JOIN` and `LEFT JOIN`;
3. why joined queries sometimes need `table.column`;
4. how `LEFT JOIN` and `IS NULL` find unmatched rows.

