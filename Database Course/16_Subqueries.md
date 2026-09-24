# 16 — Subqueries

Sometimes one query needs the result of another query.

For example:

> Show the products that cost more than the average product price.

We do not know the average price yet. First, we need a query that calculates it. Then another query can use that result.

A query written inside another query is called a **subquery**.

## 1. Start with the small query

First calculate the average price:

```sql
SELECT AVG(price) AS average_price
FROM products;
```

With our lesson data, the result is:

```text
average_price
-------------
5150.00
```

Now we can manually use that number:

```sql
SELECT id, name, price
FROM products
WHERE price > 5150.00
ORDER BY price;
```

This works, but the average may change when products are added or updated. We do not want to calculate it ourselves each time.

## 2. Put one query inside another query

Replace `5150.00` with the query that calculates the average:

```sql
SELECT id, name, price
FROM products
WHERE price > (
    SELECT AVG(price)
    FROM products
)
ORDER BY price;
```

Read it from the inside:

1. The inner query calculates the average price.
2. The outer query compares each product price with that average.
3. Only products above the average are returned.

The brackets show where the subquery begins and ends.

This inner query returns one value, so it is called a **scalar subquery**.

## 3. A subquery can return a list

Now the question is:

> Which products have appeared in an order?

First find the product IDs stored in `order_items`:

```sql
SELECT product_id
FROM order_items;
```

The result contains IDs like:

```text
product_id
----------
1
2
3
4
```

Now use that list with `IN`:

```sql
SELECT id, name
FROM products
WHERE id IN (
    SELECT product_id
    FROM order_items
)
ORDER BY id;
```

The outer query asks:

```text
Is this product ID inside the list returned by the subquery?
```

This is a **multiple-row subquery** because the inner query can return several rows.

## 4. Use EXISTS when the question is about existence

Now the question is:

> Which customers have placed at least one order?

We do not need order details. We only need to know whether an order exists.

```sql
SELECT c.id, c.full_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
);
```

Read it one customer at a time:

```text
For Ali:   Is there an order where customer_id = 1? Yes → keep Ali
For Sara:  Is there an order where customer_id = 2? Yes → keep Sara
For Hamza: Is there an order where customer_id = 3? Yes → keep Hamza
For Ayesha:Is there an order where customer_id = 4? No  → leave Ayesha out
```

`EXISTS` only checks whether the inner query finds a row. That is why `SELECT 1` is enough. The value `1` is not shown in the final result.

The inner query uses `c.id` from the outer query. This is called a **correlated subquery**.

## 5. Use NOT EXISTS to find missing relationships

Change `EXISTS` to `NOT EXISTS`:

```sql
SELECT c.id, c.full_name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
);
```

Now the question becomes:

> Keep the customer when no matching order exists.

The result is Ayesha because she has no order.

For missing relationships, `NOT EXISTS` is normally clearer and safer than `NOT IN`. A `NULL` inside a `NOT IN` list can produce a result that beginners do not expect.

## 6. Use a subquery as a temporary result

We can first calculate the total of each order:

```sql
SELECT
    order_id,
    SUM(quantity * unit_price) AS order_total
FROM order_items
GROUP BY order_id
ORDER BY order_id;
```

The result is:

```text
order_id  order_total
--------  -----------
1         9500.00
2         11500.00
3         8000.00
```

Now suppose we only want totals above 9000. We can place the first query inside `FROM`:

```sql
SELECT order_id, order_total
FROM (
    SELECT
        order_id,
        SUM(quantity * unit_price) AS order_total
    FROM order_items
    GROUP BY order_id
) AS totals
WHERE order_total > 9000
ORDER BY order_id;
```

The inner query creates a temporary result for this one statement. `totals` is the name of that result.

We use this form when we need to perform another step on a result that was already calculated.

## 7. Subquery or join?

Subqueries and joins can sometimes answer the same question.

### When we need columns from both tables

To show each order with the customer name, use a join:

```sql
SELECT o.id, c.full_name, o.status
FROM orders AS o
JOIN customers AS c
    ON c.id = o.customer_id;
```

We need columns from both `orders` and `customers`, so the join is direct and clear.

### When we only need to check whether a row exists

To find customers who have an order, use `EXISTS`:

```sql
SELECT c.id, c.full_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
);
```

A join can also do it:

```sql
SELECT DISTINCT c.id, c.full_name
FROM customers AS c
JOIN orders AS o
    ON o.customer_id = c.id;
```

But Ali has two orders, so the join first produces two Ali rows. `DISTINCT` is then needed to remove the duplicate. `EXISTS` matches the question better because the question only asks whether an order exists.

## 8. A simple rule for choosing

| What do you need? | Usually use |
|---|---|
| Columns from two related tables | `JOIN` |
| Compare with one calculated value | Scalar subquery |
| Compare with a list of values | Subquery with `IN` |
| Check whether a related row exists | `EXISTS` |
| Check whether a related row is missing | `NOT EXISTS` |
| Filter a calculated result | Subquery in `FROM` |

Do not try to use a subquery only because it looks advanced. Use the form that explains the question clearly.

## Your turn

For every question, run the inner query first. Check its result. Then place it inside the outer query.

1. Find products that cost more than the cheapest product.
2. Find products that have never appeared in `order_items`.
3. Find customers who have a paid or shipped order.
4. Calculate order totals, then return totals above 8000.

<details><summary>Show solution</summary>

```sql
SELECT id, name, price
FROM products
WHERE price > (
    SELECT MIN(price)
    FROM products
);

SELECT p.id, p.name
FROM products AS p
WHERE NOT EXISTS (
    SELECT 1
    FROM order_items AS oi
    WHERE oi.product_id = p.id
);

SELECT c.id, c.full_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
      AND o.status IN ('paid', 'shipped')
);

SELECT order_id, order_total
FROM (
    SELECT
        order_id,
        SUM(quantity * unit_price) AS order_total
    FROM order_items
    GROUP BY order_id
) AS totals
WHERE order_total > 8000;
```

</details>

## Checkpoint

Explain:

1. which query runs first in a basic subquery;
2. the difference between a subquery returning one value and one returning several rows;
3. what `EXISTS` checks;
4. why the `EXISTS` example is correlated;
5. when a join is clearer than a subquery.
