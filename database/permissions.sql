-- CampusStore Data API permissions (Assignment 8)
-- Run in the Supabase SQL Editor AFTER exposing category and products in the Data API settings.
-- Result: anon and authenticated can READ the catalogue and can never INSERT/UPDATE/DELETE it.
--
-- Three separate layers decide what a client can do:
--   1. Exposure: is the table reachable through the Data API at all? (dashboard setting)
--   2. Grants:   which operations may a role attempt on the table? (GRANT / REVOKE)
--   3. RLS:      which rows can that role see? (policies)

-- Step 0 (optional): look before changing. Policies that already exist are listed here.
SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- Step 1: grants. Remove everything, then give back read-only access.
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- Step 2: RLS stays on (already enabled by schema.sql; repeating it is harmless).
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Step 3: read policies. DROP IF EXISTS first so a re-run replaces, never duplicates.
-- No INSERT/UPDATE/DELETE policies are created for clients.
DROP POLICY IF EXISTS "Public can read categories" ON public.category;
CREATE POLICY "Public can read categories"
  ON public.category FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public can read available products" ON public.products;
CREATE POLICY "Public can read available products"
  ON public.products FOR SELECT TO anon, authenticated
  USING (is_available = true);
