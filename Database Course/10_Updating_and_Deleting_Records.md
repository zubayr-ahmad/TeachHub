# 10 — Updating and Deleting Records

We have created and read records. Now we will change and remove them.

## 1. Update one record

Suppose the Wireless Mouse price changes to 2750:

```sql
UPDATE products
SET price = 2750.00
WHERE id = 1;
```

The `WHERE` condition chooses the rows to update.

Check the result:

```sql
SELECT id, name, price
FROM products
WHERE id = 1;
```

## 2. Update several columns

```sql
UPDATE products
SET
    quantity = 10,
    active = TRUE
WHERE id = 3;
```

## 3. Update several matching rows

Increase every Accessories price by 5%:

```sql
UPDATE products
SET price = price * 1.05
WHERE category = 'Accessories';
```

Every matching row changes, so first check the same condition with `SELECT`:

```sql
SELECT id, name, price
FROM products
WHERE category = 'Accessories';
```

## 4. The dangerous missing WHERE

```sql
UPDATE products
SET active = FALSE;
```

This is valid SQL. It changes **every row** because there is no `WHERE` condition.

Before an `UPDATE` or `DELETE`:

1. write the `WHERE` condition;
2. use it in a `SELECT`;
3. inspect the matching rows;
4. then perform the change.

## 5. Delete records

Delete one record by ID:

```sql
DELETE FROM products
WHERE id = 999;
```

If ID 999 does not exist, no row is deleted. Use an ID returned by a checked `SELECT` when you want to remove a real row.

Delete inactive products that have no stock:

```sql
DELETE FROM products
WHERE active = FALSE
  AND quantity = 0;
```

This removes the complete rows. It does not delete only selected columns.

## 6. Use RETURNING

PostgreSQL can return the rows changed by a write:

```sql
UPDATE products
SET quantity = quantity + 5
WHERE id = 2
RETURNING id, name, quantity;
```

```sql
DELETE FROM products
WHERE id = 999
RETURNING *;
```

If no row has ID 999, the second statement returns no rows and deletes nothing.

## Your turn

1. Change the Desk Lamp quantity to 12.
2. Make every zero-stock product inactive.
3. Preview every inactive record with `SELECT`.
4. Delete only the product named `Discontinued Mouse Pad`.

<details><summary>Show solution</summary>

```sql
UPDATE products
SET quantity = 12
WHERE name = 'Desk Lamp';

UPDATE products
SET active = FALSE
WHERE quantity = 0;

SELECT id, name
FROM products
WHERE active = FALSE;

DELETE FROM products
WHERE name = 'Discontinued Mouse Pad'
RETURNING id, name;
```

</details>

## Checkpoint

Explain what happens when `WHERE` is missing from an `UPDATE` or `DELETE`. Then explain the safe preview process.
