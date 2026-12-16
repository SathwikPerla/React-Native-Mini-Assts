# A6 evidence: schema constraint tests

Run in the Supabase SQL Editor of my own development project (region ap-south-1) after
`database/schema.sql`. Each test runs inside `BEGIN … ROLLBACK`, so no test rows were kept.
Script: [`database/schema-tests.sql`](../../database/schema-tests.sql).

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Valid category + product insert | Row returned with generated `id`, `stock` 0, `is_available` true | Pass |
| 2 | Product with price `-1` | `violates check constraint "products_price_check"` | Rejected as expected |
| 3 | Product with category_id `-999999` | `violates foreign key constraint "products_category_id_fkey"` | Rejected as expected |
| 4 | Category with NULL name | `null value in column "name" … violates not-null constraint` | Rejected as expected |
| 5 | Delete a category that still has a product | Foreign key violation (`ON DELETE RESTRICT`) | Rejected as expected |
| 6 | RLS status and row counts | `rowsecurity` true for both tables; 0 categories, 0 products | Pass |

Screenshots: test 1 ([`a6-test-1.png`](../screenshots/a6-test-1.png)) and the row counts
from test 6 ([`a6-test-6.png`](../screenshots/a6-test-6.png)). Tests 2–5 and the RLS check in
test 6 were run and gave the expected output, but were not screenshotted. The same script was
also dry-run on a local PostgreSQL 16 database, with the same four rejections.

Note: test 1 returned id 5, not 1. Identity values used inside a rolled-back transaction are
not reused, so seed data must never assume category IDs start at 1.

RLS being on for both tables was later confirmed on the project with a screenshot, in
[A8 V4](../screenshots/a8-rls-policies.png).

No keys, passwords or connection strings appear in this file or in the screenshots.
