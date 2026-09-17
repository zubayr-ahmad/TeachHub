# 08 — Filtering with WHERE

`SELECT` chooses columns. `WHERE` chooses rows.

```text
SELECT name, price   → which columns?
WHERE price < 5000   → which rows?
```

## 1. One condition

```sql
SELECT name, price
FROM products
WHERE price < 5000;
```

Only rows whose price is below 5000 are returned.

Common comparison operators:

| Operator | Meaning |
|---|---|
| `=` | equal |
| `<>` or `!=` | not equal |
| `>` | greater than |
| `<` | less than |
| `>=` | greater than or equal |
| `<=` | less than or equal |

## 2. Text and boolean conditions

```sql
SELECT name, price
FROM products
WHERE category = 'Accessories';
```

```sql
SELECT name, quantity
FROM products
WHERE active = TRUE;
```

The boolean condition can also be written as `WHERE active`.

## 3. Combine conditions

Both conditions must be true with `AND`:

```sql
SELECT name, price, quantity
FROM products
WHERE active = TRUE
  AND quantity > 0;
```

At least one condition must be true with `OR`:

```sql
SELECT name, category
FROM products
WHERE category = 'Office'
   OR category = 'Cameras';
```

Use parentheses when mixing them:

```sql
SELECT name, category, price
FROM products
WHERE active = TRUE
  AND (category = 'Office' OR category = 'Accessories');
```

## 4. Several allowed values

`IN` is clearer than repeating many `OR` conditions:

```sql
SELECT name, category
FROM products
WHERE category IN ('Office', 'Cameras', 'Keyboards');
```

## 5. A range

```sql
SELECT name, price
FROM products
WHERE price BETWEEN 2000 AND 8000;
```

`BETWEEN` includes both boundary values.

## 6. Search inside text

```sql
SELECT name
FROM products
WHERE name ILIKE '%keyboard%';
```

`ILIKE` performs a case-insensitive pattern match in PostgreSQL.

```text
keyboard%   starts with keyboard
%keyboard   ends with keyboard
%keyboard%  contains keyboard
```

Standard SQL provides `LIKE`, which is case-sensitive in PostgreSQL.

## 7. Missing values

Use `IS NULL`, not `= NULL`:

```sql
SELECT name
FROM products
WHERE description IS NULL;
```

```sql
SELECT name
FROM products
WHERE description IS NOT NULL;
```

`NULL` means an unknown or missing value, so it is checked with `IS`.

## Your turn

Write queries for:

1. products costing 5000 or more;
2. active products with stock available;
3. products in Accessories or Office;
4. prices from 1000 through 5000;
5. names containing `mouse`, ignoring case;
6. inactive products or products with zero quantity.

<details><summary>Show solution</summary>

```sql
SELECT name, price FROM products WHERE price >= 5000;

SELECT name, quantity FROM products
WHERE active = TRUE AND quantity > 0;

SELECT name, category FROM products
WHERE category IN ('Accessories', 'Office');

SELECT name, price FROM products
WHERE price BETWEEN 1000 AND 5000;

SELECT name FROM products
WHERE name ILIKE '%mouse%';

SELECT name, quantity, active FROM products
WHERE active = FALSE OR quantity = 0;
```

</details>

## Checkpoint

Explain:

1. which part of a query selects columns;
2. which part selects rows;
3. the difference between `AND` and `OR`;
4. why parentheses matter;
5. why `NULL` uses `IS NULL`.

