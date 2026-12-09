-- Assignment 8: verify RLS, policies and privileges. Run each query on its own.

-- V1. RLS on? Expect rowsecurity = true for both.
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- V2. Policies. Expect exactly two, both SELECT, for {anon,authenticated}.
SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- V3. Privileges. Expect can_read true and every write false, for all four rows.
SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_read,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t(table_name)
ORDER BY role_name, table_name;
