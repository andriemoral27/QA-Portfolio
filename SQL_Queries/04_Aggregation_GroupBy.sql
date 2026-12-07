-- Aggregation and GROUP BY Queries
-- Example table: orders (id, user_id, amount, status, order_date)

-- Count rows
SELECT COUNT(*) FROM orders;

-- Sum / Average / Min / Max
SELECT SUM(amount) AS total_revenue FROM orders;
SELECT AVG(amount) AS avg_order FROM orders;
SELECT MIN(order_date) AS first_order, MAX(order_date) AS last_order FROM orders;

-- Group by with aggregation
SELECT status, COUNT(*) AS order_count, SUM(amount) AS total
FROM orders
GROUP BY status;

-- Group by multiple columns
SELECT status, YEAR(order_date) AS year, COUNT(*) AS order_count
FROM orders
GROUP BY status, YEAR(order_date);

-- HAVING filters aggregated results
SELECT user_id, COUNT(*) AS order_count
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 5;

-- Order results
SELECT status, COUNT(*) AS order_count
FROM orders
GROUP BY status
ORDER BY order_count DESC;
