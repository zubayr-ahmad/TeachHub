# 16 — Final Project: Course Booking System

Build the database for a small tutoring business.

Teachers offer courses. Students enrol in courses. Each course contains lessons.

## Requirements

The system must store:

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

## Part 1 — Design before SQL

Create a simple diagram showing:

- each table;
- its columns;
- primary keys;
- foreign keys;
- one-to-many and many-to-many relationships.

Answer:

1. What does one row in each table represent?
2. Which values must be unique?
3. Which values are required?
4. Which numeric values need a `CHECK` rule?
5. Which table represents the many-to-many relationship?

## Part 2 — Build the schema

Write `CREATE TABLE` statements. Use:

- automatic integer IDs;
- primary keys;
- foreign keys;
- `NOT NULL` where a value is required;
- `UNIQUE` for email addresses;
- `CHECK` for price, duration, lesson number, and enrolment status;
- useful defaults.

## Part 3 — Add data

Add at least:

- 3 teachers;
- 8 students;
- 5 courses;
- 12 lessons;
- 10 enrolments.

Include useful differences:

- one teacher with no course;
- one course with no enrolments;
- one inactive course;
- one cancelled enrolment;
- students enrolled in more than one course.

## Part 4 — Write the queries

Write SQL for:

1. all active courses;
2. courses ordered from lowest to highest price;
3. students whose name contains a search word;
4. lessons for one course, ordered by lesson number;
5. every course with its teacher's name;
6. every student and the courses they joined;
7. students with no enrolments;
8. number of lessons in each course;
9. number of active students in each course;
10. courses with at least two active enrolments;
11. average course price for each teacher;
12. the teacher whose courses have the most enrolments.

## Part 5 — Change data safely

Write SQL to:

1. change an enrolment from active to completed;
2. increase one course price;
3. make a course inactive;
4. preview cancelled enrolments;
5. delete one cancelled enrolment after previewing it.

Every `UPDATE` and `DELETE` must contain a checked `WHERE` condition.

## Part 6 — Connect Python

Create SQLAlchemy models for `Student`, `Teacher`, `Course`, and `Enrolment`.

Add Python functions to:

- list active courses;
- register a student;
- enrol a student in a course;
- list one student's courses;
- count students in each course.

Keep database credentials in `.env`, use `Decimal` for money, and use a session context for every database operation.

## Completion

The project is complete when you can explain the schema, run every query, show that invalid records are rejected, and change the same data through both pgAdmin and Python.

