-- WHERE Filtering Queries
-- Example table: orders (id, user_id, amount, status, order_date)

-- Equality filter
SELECT * FROM orders WHERE status = 'shipped';

-- Comparison operators
SELECT * FROM orders WHERE amount > 100;
SELECT * FROM orders WHERE order_date <= '2026-01-31';

-- Multiple conditions
SELECT * FROM orders
WHERE status = 'pending' AND amount > 50;

SELECT * FROM orders
WHERE status IN ('pending', 'processing');

-- Pattern matching (LIKE)
SELECT * FROM orders WHERE status LIKE 'ship%';   -- starts with "ship"
SELECT * FROM orders WHERE status LIKE '%fail%';  -- contains "fail"
SELECT * FROM orders WHERE status LIKE '____';    -- exactly 4 chars

-- NULL checks
SELECT * FROM orders WHERE user_id IS NULL;
SELECT * FROM orders WHERE user_id IS NOT NULL;

-- NOT operator
SELECT * FROM orders WHERE status <> 'cancelled';
