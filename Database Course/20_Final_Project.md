# 20 — Final Project: Course Booking System

Build a small database for a teaching center.

Teachers offer courses. Students join courses. Each course contains lessons.

Do not build everything at once. Complete one part, test it, and then continue.

## Part 1 — Understand the data

The system needs these tables:

### Teachers

- full name;
- email;
- active status.

### Students

- full name;
- email;
- joining date;
- active status.

### Courses

- title;
- description;
- teacher;
- price;
- active status.

### Lessons

- course;
- title;
- lesson number;
- duration in minutes.

### Enrolments

- student;
- course;
- enrolment date;
- status: active, completed, or cancelled.

Before writing SQL, draw the relationships:

```text
teachers 1 ───< courses 1 ───< lessons

students 1 ───< enrolments >─── 1 courses
```

Check that you can answer:

1. Why does `courses` need `teacher_id`?
2. Why is the student-course relationship many-to-many?
3. Why does that relationship need the `enrolments` table?

Do not continue until the relationships are clear.

## Part 2 — Create the tables

Write one `CREATE TABLE` statement at a time in this order:

```text
1. teachers
2. students
3. courses
4. lessons
5. enrolments
```

This order creates the parent tables before the tables that reference them.

Use:

- generated integer primary keys;
- `NOT NULL` for required values;
- `UNIQUE` for teacher and student emails;
- foreign keys for relationships;
- `CHECK (price >= 0)`;
- `CHECK (duration_minutes > 0)`;
- a check for the three allowed enrolment statuses;
- useful defaults for dates and active values.

After creating each table, check it in pgAdmin before creating the next one.

## Part 3 — Create repeatable sample data

Create `seed.sql`. Start it with:

```sql
TRUNCATE TABLE enrolments, lessons, courses, students, teachers
RESTART IDENTITY CASCADE;
```

Then insert:

- 3 teachers;
- 6 students;
- 4 courses;
- 8 lessons;
- 8 enrolments.

Include these special rows:

- one teacher with no course;
- one student with no enrolment;
- one course with no enrolment;
- one course with no lesson;
- one cancelled enrolment;
- one student enrolled in two courses.

These rows are important. They will make the outer joins easy to see.

Run `seed.sql` twice. Each run should create the same IDs and the same number of rows.

## Part 4 — Check simple queries first

Before writing joins, confirm that the data is correct:

1. Show all active courses.
2. Sort courses from lowest to highest price.
3. Show lessons for one course in lesson-number order.
4. Show active enrolments.

If these results are wrong, fix the sample data before continuing.

## Part 5 — Write the joins

Write and test one join at a time:

1. Show each course with its teacher name using `INNER JOIN`.
2. Show every teacher and any courses using `LEFT JOIN`.
3. Find the teacher who has no course.
4. Show every student and any courses they joined.
5. Find the student who has no enrolment.
6. Show every course and any enrolments, including the course with none.
7. Rewrite one left join as a right join by reversing the table order.

For every outer join, find the row containing `NULL` and explain why it is there.

## Part 6 — Create reports

Use aggregate functions for these reports:

1. Count the lessons in each course.
2. Count the active enrolments in each course.
3. Show courses with at least two active enrolments.
4. Calculate the average course price.

Make sure a course with no lesson or enrolment can still appear with a count of zero.

## Part 7 — Use subqueries

For every question, write and run the inner query first.

1. Find courses priced above the average course price.
2. Find students who have at least one enrolment using `EXISTS`.
3. Find students with no enrolment using `NOT EXISTS`.
4. Find teachers whose IDs appear in the courses table using `IN`.
5. Calculate enrolment counts in a subquery, then keep counts above one.

Choose one question and explain why a join or a subquery is clearer for it.

## Part 8 — Change data safely

Write SQL to:

1. change one active enrolment to completed;
2. change one course price;
3. make one course inactive;
4. preview one cancelled enrolment with `SELECT`;
5. delete that enrolment using the same checked `WHERE` condition.

Run the `SELECT` before each `UPDATE` or `DELETE` so you know which row will change.

## Part 9 — Connect with Python

Use the lesson 17 example as the starting point.

First make only the connection:

1. Load `DATABASE_URL` from `.env`.
2. Create the SQLAlchemy engine.
3. Run `SELECT current_database()`.
4. Print the database name.

After the connection works, add these one at a time:

1. List all active courses.
2. Accept a teacher ID and list that teacher's courses.
3. Use a bound parameter for the teacher ID.
4. Print the course title and price.

Do not create ORM models. ORM will be covered in the backend course.

## Part 10 — Add PGVector search

Use the lessons 18 and 19 application as the starting point. Do not rebuild the PGVector setup from memory.

Complete these steps:

1. Change `TABLE_NAME` and the row-count query from `rag_documents` to `course_documents`.
2. Create one LangChain `Document` for each course.
3. Put the course title and description in `page_content`.
4. Put the course ID in metadata.
5. Store the documents only when the table is empty.
6. Ask for the three most relevant courses.
7. Print the retrieved course titles before generating an answer.
8. Use the retrieved courses in the same small RAG chain.

Test with questions such as:

```text
Which course can help me learn databases?
Is there a beginner Python course?
Do you have a course about mobile game development?
```

If the documents do not contain the answer, the RAG system should say that it does not know.

## What to submit

```text
course_booking/
├── schema.sql
├── seed.sql
├── queries.sql
├── app.py
├── rag.py
├── requirements.txt
├── .env.example
└── README.md
```

The README only needs:

- how to create the database;
- how to install the packages;
- which environment values are needed;
- how to run `app.py` and `rag.py`.

Do not submit a real `.env` file or API key.

## Final check

The project is complete when you can show:

1. the relationships between the five tables;
2. the same sample data after running `seed.sql` again;
3. matched and unmatched rows in the joins;
4. one scalar subquery, one `EXISTS`, and one `NOT EXISTS` query;
5. a working Python database connection;
6. a vector table created automatically;
7. relevant documents printed before the RAG answer;
8. no duplicate vector documents after running the program again.
