-- Assignment 6: controlled constraint tests.
-- Run in the Supabase SQL Editor AFTER schema.sql. Every statement is wrapped in a
-- transaction that is rolled back, so no test row is kept. Run each numbered block on its own
-- (the SQL Editor stops at the first error, which is the expected result for blocks 2-5).

-- 1. GOOD insert: ids are generated, defaults are filled. Expect 1 category + 1 product row.
BEGIN;
  WITH c AS (
    INSERT INTO public.category (name, image)
    VALUES ('__test_category__', 'https://example.com/test.png') RETURNING id, created_at
  )
  INSERT INTO public.products (name, category_id, quantity, price, image)
  SELECT '__test_product__', c.id, '1 unit', 10.50, 'https://example.com/test.png' FROM c
  RETURNING id, category_id, stock, is_available, created_at;   -- stock 0, is_available true
ROLLBACK;

-- 2. NEGATIVE price. Expect: violates check constraint "products_price_check".
BEGIN;
  INSERT INTO public.category (name, image) VALUES ('__test_category__', 'https://example.com/test.png');
  INSERT INTO public.products (name, category_id, quantity, price, image)
  SELECT '__test_product__', id, '1 unit', -1, 'https://example.com/test.png'
  FROM public.category WHERE name = '__test_category__';
ROLLBACK;

-- 3. INVALID category reference. Expect: violates foreign key constraint "products_category_id_fkey".
BEGIN;
  INSERT INTO public.products (name, category_id, quantity, price, image)
  VALUES ('__test_product__', -999999, '1 unit', 10, 'https://example.com/test.png');
ROLLBACK;

-- 4. NULL name. Expect: null value in column "name" violates not-null constraint.
BEGIN;
  INSERT INTO public.category (name, image) VALUES (NULL, 'https://example.com/test.png');
ROLLBACK;

-- 5. DELETE a category that still has a product. Expect: foreign key violation (ON DELETE RESTRICT).
BEGIN;
  WITH c AS (
    INSERT INTO public.category (name, image)
    VALUES ('__test_category__', 'https://example.com/test.png') RETURNING id
  )
  INSERT INTO public.products (name, category_id, quantity, price, image)
  SELECT '__test_product__', id, '1 unit', 10, 'https://example.com/test.png' FROM c;
  DELETE FROM public.category WHERE name = '__test_category__';
ROLLBACK;

-- 6. Confirm RLS is on for both tables (expect rowsecurity = true twice) and nothing was kept.
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');
SELECT (SELECT count(*) FROM public.category) AS categories, (SELECT count(*) FROM public.products) AS products;
