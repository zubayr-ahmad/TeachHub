# 09 — Sorting and Limiting Results

A table does not promise a natural row order. If the order matters, write it in the query.

## 1. Sort ascending

```sql
SELECT name, price
FROM products
ORDER BY price ASC;
```

`ASC` means ascending: smallest to largest. It is the default, but writing it makes the intention clear while learning.

## 2. Sort descending

```sql
SELECT name, price
FROM products
ORDER BY price DESC;
```

`DESC` means descending: largest to smallest.

Text can also be sorted:

```sql
SELECT name, category
FROM products
ORDER BY name ASC;
```

## 3. Sort by more than one column

```sql
SELECT name, category, price
FROM products
ORDER BY category ASC, price DESC;
```

The database first groups the result order by category. Products in the same category are then ordered by price.

## 4. Filter, sort, and limit together

Find the three cheapest active products that are in stock:

```sql
SELECT name, price, quantity
FROM products
WHERE active = TRUE
  AND quantity > 0
ORDER BY price ASC
LIMIT 3;
```

Read it in this logical order:

```text
FROM       choose the table
WHERE      keep matching rows
SELECT     choose output columns
ORDER BY   sort the result
LIMIT      keep the requested number
```

We still write SQL in its normal syntax order: `SELECT`, `FROM`, `WHERE`, `ORDER BY`, `LIMIT`.

## 5. Skip rows with OFFSET

```sql
SELECT name, price
FROM products
ORDER BY id
LIMIT 3 OFFSET 3;
```

This skips the first three rows and returns the next three. It is a simple form of pagination.

## Your turn

Write queries for:

1. products from highest to lowest price;
2. products alphabetically by name;
3. categories alphabetically, then expensive products first inside each category;
4. the two most expensive active products;
5. rows 6–10 when ordered by ID.

<details><summary>Show solution</summary>

```sql
SELECT name, price FROM products ORDER BY price DESC;

SELECT name FROM products ORDER BY name ASC;

SELECT name, category, price
FROM products
ORDER BY category ASC, price DESC;

SELECT name, price
FROM products
WHERE active = TRUE
ORDER BY price DESC
LIMIT 2;

SELECT id, name
FROM products
ORDER BY id
LIMIT 5 OFFSET 5;
```

</details>

## Checkpoint

Explain why `LIMIT 3` without `ORDER BY` does not mean “the three cheapest” or “the three newest.”

