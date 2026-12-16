# A7 evidence: seed data and query exercises

All steps ran in the Supabase SQL Editor / Table Editor of my own development project.

## Seed

| Step | How | Result |
|---|---|---|
| Batch seed | [`database/seed.sql`](../../database/seed.sql) in SQL Editor | 6 categories, 16 products ([screenshot](../screenshots/a7-seed-counts.png)) |
| Generated category IDs | Table Editor → category | Stationery 6, Snacks 7, Study Gear 8, Bottles & Flasks 9, Room Essentials 10, Lab Supplies 11 ([screenshot](../screenshots/a7-category-ids.png)) |
| Manual insert | Table Editor → products → Insert row: *Sticky Notes Pack*, category_id 6 (Stationery), 5 pads, ₹60, temporary placehold.co PNG | Row created ([form screenshot](../screenshots/a7-manual-insert.png)) |

The IDs start at 6, not 1, because the A6 tests used up IDs 1–5 inside rolled-back
transactions. The seed never types an ID: products find their category by name. Re-running
`seed.sql` adds nothing (categories use `ON CONFLICT (name) DO NOTHING`; products are skipped
when the same name already exists in that category). This was checked on a local PostgreSQL
dry run. The manually inserted product is not in `seed.sql`, so it is never duplicated.

## Queries ([`database/queries.sql`](../../database/queries.sql))

| Query | Question | Result |
|---|---|---|
| Q1a / Q1b | All categories, all products | 6 categories; 17 products |
| Q2 | Products in Study Gear | 12-Digit Desk Calculator, Hanging Study Light, Wireless Mouse |
| Q3 | `ILIKE '%BOTTLE%'` | Pastel Steel Bottle, Wood Finish Steel Bottle |
| Q4a | Price below ₹100, cheapest first | Smooth Gel Pen 25, Masala Noodles Bowl 56, Sticky Notes Pack 60, Ruled Notebook 85 |
| Q4b | All products by price | 25 … 1199 (Wooden Bedside Shelf last) |
| Q5 | JOIN products to category names | 17 rows, each with its category name |
| Q6 | Products per category (LEFT JOIN) | Stationery 4, Snacks 3, Study Gear 3, Bottles & Flasks 3, Room Essentials 4, Lab Supplies 0 ([screenshot](../screenshots/a7-count-per-category.png)) |
| Q7a | Targeted image update | 1 row: id 15, Insulated Steel Flask ([screenshot](../screenshots/a7-targeted-update.png)) |

Q6 and Q7a are from the Supabase project (screenshots). Q1–Q5 and Q7b were checked against the
same seed and manual row in a local PostgreSQL dry run.

Q7a is limited by both product name and category, and `RETURNING` shows that exactly one row
changed. No bulk updates or deletes were run.

The Supabase results grid draws "400x400" as "400×400". That is the font, not the data: the SQL
uses a plain letter x.

## Coverage against the brief

- 6 categories (5 populated + Lab Supplies left empty on purpose for the app's empty state)
- 17 products, at least 2 in every populated category
- Odd counts: Snacks, Study Gear, Bottles & Flasks (3 each), for the A10 odd-grid test
- Prices are numeric, quantities are pack sizes, images are HTTPS. Two placehold.co PNGs are
  marked temporary
