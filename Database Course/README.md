# Databases

We already know how to keep data in Python variables, lists, dictionaries, and files. Now we will learn how real applications store and manage their data.

We will use PostgreSQL when we start working with a database. The same main concepts apply to other relational databases.

## Lessons

| # | Lesson | What we will learn |
|---|---|---|
| 01 | [Why Do We Need a Database?](01_Why_Do_We_Need_A_Database.md) | The problem a database solves and why application data cannot live only in Python memory |
| 02 | [Tables, Rows and Columns](02_Tables_Rows_and_Columns.md) | How a relational database organizes records |
| 03 | [How an Application Talks to a Database](03_How_An_Application_Talks_To_A_Database.md) | Database server, client, query, result, and the request flow |
| 04 | [Designing Our First Table](04_Designing_Our_First_Table.md) | Turning a real requirement into columns and suitable data types |
| 05 | [Installing PostgreSQL and pgAdmin](05_Installing_PostgreSQL_and_pgAdmin.md) | Install the server and client, create `shop`, and run the first live query |
| 06 | [Creating Tables and Adding Records](06_Creating_Tables_and_Adding_Records.md) | `CREATE TABLE`, common types, defaults, and `INSERT` |
| 07 | [Selecting Data](07_Selecting_Data.md) | `SELECT`, columns, aliases, calculations, `DISTINCT`, and `LIMIT` |
| 08 | [Filtering with WHERE](08_Filtering_with_WHERE.md) | Comparisons, `AND`, `OR`, `IN`, `BETWEEN`, text search, and `NULL` |
| 09 | [Sorting and Limiting Results](09_Sorting_and_Limiting_Results.md) | `ORDER BY`, multiple sort columns, `LIMIT`, and `OFFSET` |
| 10 | [Updating and Deleting Records](10_Updating_and_Deleting_Records.md) | Safe `UPDATE` and `DELETE` operations |
| 11 | [Primary Keys and Constraints](11_Primary_Keys_and_Constraints.md) | Primary keys, `UNIQUE`, `CHECK`, `NOT NULL`, and defaults |
| 12 | [Foreign Keys and Relationships](12_Foreign_Keys_and_Relationships.md) | One-to-many, many-to-many, and junction tables |
| 13 | [Joining Tables](13_Joining_Tables.md) | Start with two tables, learn `INNER JOIN`, and then join several related tables |
| 14 | [Outer Joins and Missing Rows](14_Outer_Joins_and_Missing_Rows.md) | Build `LEFT`, `RIGHT`, and `FULL` joins and understand why unmatched columns become `NULL` |
| 15 | [Aggregates, GROUP BY and HAVING](15_Aggregates_GROUP_BY_and_HAVING.md) | Counts, totals, grouping, group filters, and reports |
| 16 | [Subqueries](16_Subqueries.md) | Run the inner query first, then build scalar, list, `EXISTS`, and table subqueries |
| 17 | [Connecting Python with SQLAlchemy](17_Connecting_Python_with_SQLAlchemy.md) | Connect from one Python file, run SQL, bind values safely, and make one change |
| 18 | [PGVector Storage and Retrieval](18_PGVector_Storage_and_Retrieval.md) | Enable vectors, create the table automatically, store documents, and retrieve relevant documents |
| 19 | [Building RAG with PGVector](19_Building_RAG_with_PGVector.md) | Turn the PostgreSQL vector store into a retriever and use it in a small grounded RAG chain |
| 20 | [Final Project](20_Final_Project.md) | Build the course booking database in small stages and add Python and semantic search at the end |

Work through the lessons in order. Each one explains one idea, uses it, and then gives you something to solve.

Lessons 06–19 continue with the same `shop` database. Keep it available because every lesson adds something to it.

The SQLAlchemy lesson deliberately uses SQLAlchemy Core rather than an ORM. ORM concepts belong in the backend course, where models, relationships, and application architecture can be taught together.
