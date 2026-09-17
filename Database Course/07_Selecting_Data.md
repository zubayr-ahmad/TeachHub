# 07 — Selecting Data

The `products` table now contains records. We use `SELECT` to read them.

## 1. Select every column

```sql
SELECT *
FROM products;
```

`*` means every column. This is convenient while exploring a small table.

## 2. Select specific columns

```sql
SELECT name, price
FROM products;
```

The database returns only `name` and `price`. The table itself is unchanged.

```text
products table
      │
      ├── id          not requested
      ├── name    ─┐
      ├── category │ returned
      ├── price   ─┘
      └── quantity    not requested
```

In an application, select the columns you actually need.

## 3. Change output labels with aliases

```sql
SELECT
    name AS product_name,
    price AS unit_price
FROM products;
```

An alias changes the heading in the result. It does not rename the real column.

## 4. Calculate values in a result

```sql
SELECT
    name,
    price,
    quantity,
    price * quantity AS stock_value
FROM products;
```

`stock_value` is calculated for the result. It is not stored as a new column.

## 5. Remove repeated result values

```sql
SELECT DISTINCT category
FROM products;
```

Without `DISTINCT`, the category `Accessories` appears once for every matching product. With it, each category appears once.

## 6. Limit the result

```sql
SELECT id, name, price
FROM products
LIMIT 3;
```

`LIMIT 3` returns at most three rows. Without ordering, do not assume which three rows will always come first.

## Your turn

Write queries that return:

1. all product columns;
2. only product name and quantity;
3. product name and price, with `price` shown as `selling_price`;
4. every different category;
5. name, price, quantity, and total stock value;
6. at most five rows.

<details><summary>Show solution</summary>

```sql
SELECT * FROM products;

SELECT name, quantity FROM products;

SELECT name, price AS selling_price FROM products;

SELECT DISTINCT category FROM products;

SELECT name, price, quantity, price * quantity AS stock_value
FROM products;

SELECT id, name FROM products LIMIT 5;
```

</details>

## Checkpoint

Explain the difference between:

- `SELECT *` and selecting named columns;
- a real column and a calculated result;
- a column name and an alias;
- a normal result and a `DISTINCT` result.

