# 05 — Installing PostgreSQL and pgAdmin

We are ready to work with a real database.

We will install two things:

- **PostgreSQL** — the database server that stores and manages our data.
- **pgAdmin** — a graphical client that we will use to connect to PostgreSQL and run SQL.

```text
pgAdmin  ──SQL query──>  PostgreSQL
pgAdmin  <──result────  PostgreSQL
 client                   server
```

## 1. Download PostgreSQL

Open the official Windows download page:

<https://www.postgresql.org/download/windows/>

Use the interactive installer. It includes PostgreSQL Server and pgAdmin, so a separate pgAdmin installation is normally not needed.

Choose a currently supported PostgreSQL version offered by the installer. The lessons do not depend on one exact version.

## 2. Installer options

Keep these components selected:

- PostgreSQL Server;
- pgAdmin 4;
- Command Line Tools.

Stack Builder is not needed for this course.

The default installation and data directories are fine.

## 3. Set the database password

The installer asks for a password for the `postgres` user.

`postgres` is the default administrator account created during installation. Use a password you can remember during the course and write it somewhere safe. Do not place a real production password in source code.

Keep the default port:

```text
5432
```

Keep the default locale unless there is a reason to change it.

## 4. Open pgAdmin

Open **pgAdmin 4** after installation.

The first time it opens, it may ask for a master password. This password protects saved connection passwords inside pgAdmin. It is separate from the PostgreSQL `postgres` password. But for simplicity, you can use the same password for both. Don't worry, this is not a production system.

In the object browser, open:

```text
Servers
└── PostgreSQL
    ├── Databases
    ├── Login/Group Roles
    └── Tablespaces
```

If asked for the server password, enter the password created during installation.

## 5. Create the course database

Right-click **Databases**, then choose **Create → Database**.

Use:

```text
Database: shop
Owner: postgres
```

Click **Save**.

The server now contains a database named `shop`.

```text
PostgreSQL server
├── postgres
├── shop        ← our course database
└── template databases
```

## 6. Open the Query Tool

Select the `shop` database, then open **Tools → Query Tool**.

Run:

```sql
SELECT current_database();
```

The result should contain:

```text
shop
```

Now run:

```sql
SELECT version();
```

This shows that the client can send a query and the server can return a result.

## 7. If the connection does not work

Check these values:

```text
Host: localhost
Port: 5432
Maintenance database: postgres
Username: postgres
Password: the password from installation
```

Also check that the PostgreSQL Windows service is running. Search Windows for **Services**, then find a service whose name starts with `postgresql`.

Do not reinstall immediately. First read the complete error and check the host, port, username, and password.

## Your turn

Run each query separately:

```sql
SELECT current_database();
SELECT current_user;
SELECT version();
SELECT 10 + 5 AS answer;
```

Explain what the client sent and what the server returned.

## Checkpoint

Before moving on, confirm that you can:

1. open pgAdmin;
2. connect to the PostgreSQL server;
3. find the `shop` database;
4. open its Query Tool;
5. run a query and see its result.

## Official pages

- PostgreSQL Windows installer: <https://www.postgresql.org/download/windows/>
- pgAdmin downloads: <https://www.pgadmin.org/download/>
