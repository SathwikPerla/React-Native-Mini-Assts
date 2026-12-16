-- CampusStore query exercises (Assignment 7)
-- Run one numbered query at a time in the SQL Editor (it only shows the last result).
-- Category IDs are looked up by name, never typed in.

-- Q1a. All categories
SELECT id, name, image FROM public.category ORDER BY id;

-- Q1b. All products
SELECT id, name, category_id, quantity, price, stock, is_available FROM public.products ORDER BY id;

-- Q2. Products in one category (Study Gear)
SELECT id, name, quantity, price
FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Study Gear')
ORDER BY name;

-- Q3. Case-insensitive partial name search ("BOTTLE" matches "Steel Bottle")
SELECT id, name, price FROM public.products WHERE name ILIKE '%BOTTLE%' ORDER BY name;

-- Q4a. Products under ₹100
SELECT id, name, price FROM public.products WHERE price < 100 ORDER BY price ASC;

-- Q4b. All products, cheapest first
SELECT id, name, price FROM public.products ORDER BY price ASC, name;

-- Q5. Products with their category name (JOIN)
SELECT p.name AS product, c.name AS category, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- Q6. Products per category, including categories with none (LEFT JOIN keeps Lab Supplies at 0)
SELECT c.name AS category, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- Q7a. Targeted image update: only the Insulated Steel Flask in Bottles & Flasks.
-- RETURNING shows exactly which row changed; expect 1 row.
UPDATE public.products
SET image = 'https://placehold.co/400x400/png?text=Steel+Flask+750ml'
WHERE name = 'Insulated Steel Flask'
  AND category_id = (SELECT id FROM public.category WHERE name = 'Bottles & Flasks')
RETURNING id, name, image;

-- Q7b. Verify: only that row has the new image
SELECT id, name, image FROM public.products WHERE image LIKE '%Steel+Flask+750ml%';
