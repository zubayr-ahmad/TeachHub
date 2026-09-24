# 15 — Aggregates, GROUP BY and HAVING

So far, each result row usually represented one stored row. Aggregate functions calculate a result from several rows.

## 1. Aggregate functions

```sql
SELECT COUNT(*) AS product_count
FROM products;
```

Common aggregate functions:

| Function | Result |
|---|---|
| `COUNT` | Number of rows or values |
| `SUM` | Total |
| `AVG` | Average |
| `MIN` | Smallest value |
| `MAX` | Largest value |

```sql
SELECT
    COUNT(*) AS products,
    MIN(price) AS cheapest,
    MAX(price) AS most_expensive,
    AVG(price) AS average_price,
    SUM(quantity) AS total_units
FROM products;
```

## 2. GROUP BY

One total for the whole table:

```sql
SELECT COUNT(*)
FROM products;
```

One total for each category:

```sql
SELECT
    category,
    COUNT(*) AS product_count
FROM products
GROUP BY category;
```

`GROUP BY category` places rows with the same category into a group. `COUNT(*)` then runs once per group.

```text
Accessories: Wireless Mouse, Laptop Stand, HDMI Cable → count 3
Cameras:     Webcam                                  → count 1
Keyboards:   Mechanical Keyboard                     → count 1
Office:      Desk Lamp                               → count 1
```

## 3. More calculations per group

```sql
SELECT
    category,
    COUNT(*) AS product_count,
    ROUND(AVG(price), 2) AS average_price,
    SUM(quantity) AS total_units
FROM products
GROUP BY category
ORDER BY category;
```

Every selected column must either:

- appear in `GROUP BY`; or
- be used inside an aggregate function.

## 4. WHERE filters rows before grouping

```sql
SELECT
    category,
    COUNT(*) AS active_products
FROM products
WHERE active = TRUE
GROUP BY category;
```

Inactive rows are removed first. The remaining rows are grouped.

## 5. HAVING filters groups

Find categories containing at least two products:

```sql
SELECT
    category,
    COUNT(*) AS product_count
FROM products
GROUP BY category
HAVING COUNT(*) >= 2;
```

```text
WHERE  → filters individual rows before grouping
HAVING → filters completed groups after grouping
```

## 6. Aggregate across joined tables

Calculate each order total:

```sql
SELECT
    o.id AS order_id,
    c.full_name AS customer,
    SUM(oi.quantity * oi.unit_price) AS order_total
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
JOIN order_items AS oi ON oi.order_id = o.id
GROUP BY o.id, c.full_name
ORDER BY o.id;
```

Count orders for every customer, including zero:

```sql
SELECT
    c.id,
    c.full_name,
    COUNT(o.id) AS order_count
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.full_name
ORDER BY order_count DESC;
```

We count `o.id`, not `*`. For a customer without an order, the left join creates an empty right side. `COUNT(o.id)` ignores that `NULL` and returns zero.

## Your turn

Write queries for:

1. the number of active products;
2. total stock quantity per category;
3. categories whose average price is above 5000;
4. the total quantity of each product sold;
5. customers who have placed at least two orders.

<details><summary>Show solution</summary>

```sql
SELECT COUNT(*) AS active_products
FROM products
WHERE active = TRUE;

SELECT category, SUM(quantity) AS total_quantity
FROM products
GROUP BY category;

SELECT category, AVG(price) AS average_price
FROM products
GROUP BY category
HAVING AVG(price) > 5000;

SELECT p.id, p.name, SUM(oi.quantity) AS units_sold
FROM products AS p
JOIN order_items AS oi ON oi.product_id = p.id
GROUP BY p.id, p.name;

SELECT c.id, c.full_name, COUNT(o.id) AS order_count
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.full_name
HAVING COUNT(o.id) >= 2;
```

</details>

## Checkpoint

Explain the difference between `WHERE` and `HAVING`, and why a non-aggregated selected column normally belongs in `GROUP BY`.
