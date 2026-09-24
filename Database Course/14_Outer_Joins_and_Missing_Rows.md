# 14 — Outer Joins and Missing Rows

An inner join keeps only matching rows. Sometimes that is not what we need.

Suppose the question is:

> Show every customer, including customers who have never ordered.

Ayesha has no order. An inner join removes her. An **outer join** can keep her.

Use the data inserted in lesson 13.

## 1. See what INNER JOIN leaves out

Run:

```sql
SELECT
    c.id,
    c.full_name,
    o.id AS order_id
FROM customers AS c
JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY c.id, o.id;
```

The result contains Ali, Sara, and Hamza. Ayesha is missing because she has no matching order.

## 2. Keep every customer with LEFT JOIN

Change `JOIN` to `LEFT JOIN`:

```sql
SELECT
    c.id,
    c.full_name,
    o.id AS order_id,
    o.status
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY c.id, o.id;
```

Now the result includes:

```text
id  full_name     order_id  status
--  ------------  --------  ---------
1   Ali Khan      1         paid
1   Ali Khan      2         shipped
2   Sara Ahmed    3         pending
3   Hamza Noor    4         cancelled
4   Ayesha Malik  NULL      NULL
```

The left table is `customers`, so all customers remain.

PostgreSQL cannot find an order for Ayesha. It fills the order columns with `NULL`.

```text
LEFT JOIN = keep every row from the left table
```

## 3. Find only the unmatched customers

The previous result includes all customers. To keep only customers without an order, check the joined order ID:

```sql
SELECT c.id, c.full_name
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.id IS NULL;
```

The result is Ayesha.

The steps are:

1. Keep every customer with `LEFT JOIN`.
2. Put `NULL` in the order columns when no order exists.
3. Keep only those `NULL` rows with `WHERE`.

## 4. Keep every product

Use the same pattern with products and order items:

```sql
SELECT
    p.id,
    p.name,
    oi.order_id
FROM products AS p
LEFT JOIN order_items AS oi
    ON oi.product_id = p.id
ORDER BY p.id;
```

Desk Lamp and HDMI Cable have `NULL` as the order ID because they have never been ordered.

Find only those products:

```sql
SELECT p.id, p.name
FROM products AS p
LEFT JOIN order_items AS oi
    ON oi.product_id = p.id
WHERE oi.product_id IS NULL;
```

## 5. RIGHT JOIN

`RIGHT JOIN` keeps every row from the table written on the right:

```sql
SELECT
    p.id,
    p.name,
    oi.order_id
FROM order_items AS oi
RIGHT JOIN products AS p
    ON p.id = oi.product_id
ORDER BY p.id;
```

Here, `products` is on the right, so every product remains.

Compare it with the earlier left join:

```sql
FROM products AS p
LEFT JOIN order_items AS oi
```

Both queries return the same rows. We only swapped the table order and changed the join direction.

Many people find the left join easier because the query begins with the table they want to keep.

## 6. FULL JOIN

`FULL JOIN` keeps rows from both sides:

```sql
SELECT
    c.full_name,
    o.id AS order_id,
    o.status
FROM customers AS c
FULL JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY c.id, o.id;
```

It keeps:

- customers with matching orders;
- customers without orders;
- orders without customers.

Our foreign key does not allow an order without a customer. Therefore, only Ayesha is unmatched in this data.

`FULL JOIN` is useful when either table may have a valid row without a match. Do not use it when the question only needs one side preserved.

## 7. Compare the join types

| Join | Rows it keeps |
|---|---|
| `INNER JOIN` | Matching rows only |
| `LEFT JOIN` | Every left row and any matching right rows |
| `RIGHT JOIN` | Every right row and any matching left rows |
| `FULL JOIN` | All rows from both sides |

For left and right joins, the table order is part of the meaning.

## Your turn

Write and run one query at a time:

1. Show every customer and any order they placed.
2. Find customers who have no orders.
3. Show every order, including order 4, and any order items.
4. Find orders that contain no items.
5. Show every product using `RIGHT JOIN`, then rewrite it using `LEFT JOIN`.

<details><summary>Show solution</summary>

```sql
SELECT c.full_name, o.id AS order_id
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id;

SELECT c.id, c.full_name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL;

SELECT o.id, oi.product_id
FROM orders AS o
LEFT JOIN order_items AS oi ON oi.order_id = o.id;

SELECT o.id
FROM orders AS o
LEFT JOIN order_items AS oi ON oi.order_id = o.id
WHERE oi.order_id IS NULL;

SELECT p.name, oi.order_id
FROM order_items AS oi
RIGHT JOIN products AS p ON p.id = oi.product_id;

SELECT p.name, oi.order_id
FROM products AS p
LEFT JOIN order_items AS oi ON oi.product_id = p.id;
```

</details>

## Checkpoint

Explain:

1. why Ayesha disappears from an inner join;
2. why she appears in a left join;
3. why her order columns contain `NULL`;
4. how `LEFT JOIN` and `IS NULL` find missing relationships;
5. how a right join can be rewritten as a left join.

