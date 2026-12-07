# SQL Queries — QA Portfolio

A collection of short, practical SQL queries I use during manual and exploratory testing to verify application data and investigate bugs.

Syntax targets **T-SQL (SQL Server)**. Queries use example tables (`users`, `orders`, `products`) that you can adapt to your own schema.

## Files

| File | Topics covered |
|------|----------------|
| `01_Select_Basics.sql` | SELECT, columns, aliases, DISTINCT, TOP, COUNT |
| `02_Where_Filtering.sql` | WHERE, comparison operators, IN, LIKE, IS NULL, NOT |
| `03_Joins.sql` | INNER, LEFT, RIGHT, multiple joins, self joins |
| `04_Aggregation_GroupBy.sql` | COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING, ORDER BY |

## How I use these in testing

- **Data verification** — confirm records created/updated/deleted via the UI match what's in the database.
- **Bug investigation** — verify expected vs. actual data returned by filters, joins, and aggregates.
- **Spot checks** — quick SELECTs to confirm test data was created correctly.

