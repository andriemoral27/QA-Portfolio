-- Basic SELECT Queries
-- Example table: users (id, name, email, created_at, status)

-- Select all columns
SELECT * FROM users;

-- Select specific columns
SELECT name, email FROM users;

-- Select a limited number of rows (useful for quick data checks)
SELECT TOP 10 * FROM users;

-- Count total records
SELECT COUNT(*) FROM users;

-- Distinct values (e.g., unique statuses)
SELECT DISTINCT status FROM users;

-- Alias a column for readability
SELECT name AS full_name, created_at AS signup_date FROM users;
