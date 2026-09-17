# 12 — Foreign Keys and Relationships

Customers place orders. An order must record which customer placed it.

We could copy the customer's name and email into every order, but that repeats customer information. Instead, we store the customer's ID.

```text
customers                         orders
---------                         ------
id = 2  <-----------------------  customer_id = 2
Sara Ahmed                        order 1001
```

## 1. Create the orders table

```sql
CREATE TABLE orders (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    ordered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT orders_status_valid
        CHECK (status IN ('pending', 'paid', 'shipped', 'cancelled')),
    CONSTRAINT orders_customer_fk
        FOREIGN KEY (customer_id) REFERENCES customers(id)
);
```

`customer_id` is a **foreign key**. Its value must match an existing `customers.id`.

## 2. What the relationship means

```text
customers.id       orders.customer_id
------------       ------------------
1 Ali              1 order A
                   1 order B

2 Sara             2 order C
```

One customer can have many orders. Each order belongs to one customer.

This is a **one-to-many relationship**:

```text
customers  1 ─────────< many  orders
```

The foreign key goes on the “many” side because every order needs to point to its customer.

## 3. Insert valid orders

```sql
INSERT INTO orders (customer_id, status, ordered_at)
VALUES
    (1, 'paid', '2026-08-24 10:00'),
    (1, 'shipped', '2026-08-26 15:30'),
    (2, 'pending', '2026-08-28 09:15'),
    (3, 'cancelled', '2026-08-28 12:00');
```

## 4. Try an invalid relationship

```sql
INSERT INTO orders (customer_id, status)
VALUES (999, 'pending');
```

This fails because customer 999 does not exist. The foreign key prevents an order from pointing to a missing customer.

## 5. Order items: connecting orders and products

One order can contain several products, and one product can appear in several orders. This is a **many-to-many relationship**.

We represent it with a middle table:

```text
orders  1 ───< order_items >─── 1  products
```

```sql
CREATE TABLE order_items (
    order_id INTEGER NOT NULL REFERENCES orders(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
    PRIMARY KEY (order_id, product_id)
);
```

The combined primary key prevents the same product from appearing twice in one order. Its quantity is stored in one row instead.

`unit_price` stores the price at the time of the order. The current product price may change later, but an old order total should not change.

## 6. Add order items

Check your generated IDs first:

```sql
SELECT id, name FROM products ORDER BY id;
SELECT id, customer_id, status FROM orders ORDER BY id;
```

Then use IDs that exist in your tables. For example:

```sql
INSERT INTO order_items (order_id, product_id, quantity, unit_price)
VALUES
    (1, 1, 2, 2750.00),
    (1, 2, 1, 4500.00),
    (2, 4, 1, 11500.00),
    (3, 5, 1, 8000.00);
```

If your IDs differ, replace them with the actual values returned by the earlier queries.

## Your turn

Draw the relationship and decide where the foreign key belongs:

1. One teacher teaches many courses.
2. One course contains many lessons.
3. Students can join many courses, and courses can contain many students.

<details><summary>Show answer</summary>

```text
teachers 1 ───< courses
courses.teacher_id → teachers.id

courses 1 ───< lessons
lessons.course_id → courses.id

students 1 ───< enrolments >─── 1 courses
enrolments.student_id → students.id
enrolments.course_id  → courses.id
```

</details>

## Checkpoint

Explain:

1. what a foreign key protects;
2. why `orders` stores `customer_id` rather than copying all customer details;
3. where the foreign key goes in a one-to-many relationship;
4. why a many-to-many relationship needs a middle table.

