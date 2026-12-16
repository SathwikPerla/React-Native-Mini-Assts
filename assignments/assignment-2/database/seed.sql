-- CampusStore seed data (Assignment 7)
-- Run in the Supabase SQL Editor after schema.sql. Safe to re-run: categories skip on the
-- unique name, and products skip when the same name already exists in the same category.
-- Category IDs are never typed in: products find their category by name.
--
-- Not in this file: "Sticky Notes Pack", which is added by hand in Table Editor (see
-- docs/evidence/a7-seed-and-queries.md) so the seed never duplicates it.
--
-- Images are Unsplash photos, except rows marked TEMPORARY, which use a placehold.co PNG
-- until a real photo is available.

-- 1. Categories, in the same order as the app's original local list.
INSERT INTO public.category (name, image)
VALUES
  ('Stationery',       'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop'),
  ('Snacks',           'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop'),
  ('Study Gear',       'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop'),
  ('Bottles & Flasks', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop'),
  ('Room Essentials',  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop'),
  ('Lab Supplies',     'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=400&fit=crop')
ON CONFLICT (name) DO NOTHING;

-- 2. Products. Lab Supplies is left empty on purpose (empty-category test in the app).
INSERT INTO public.products (name, category_id, quantity, price, image, stock)
SELECT v.name, c.id, v.quantity, v.price, v.image, v.stock
FROM (VALUES
  ('Stationery',       'Ruled Notebook',           '200 pages', 85,   'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop', 40),
  ('Stationery',       'Smooth Gel Pen',           '1 pen',     25,   'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=400&fit=crop', 120),
  ('Stationery',       'Metal Body Ball Pen',      '1 pen',     120,  'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=400&fit=crop', 30),
  ('Snacks',           'Roasted Almonds',          '200 g',     180,  'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&h=400&fit=crop', 25),
  ('Snacks',           'Choco Nut Bars',           '3 bars',    150,  'https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=400&h=400&fit=crop', 35),
  ('Snacks',           'Masala Noodles Bowl',      '1 serving', 56,   'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop', 60),
  ('Study Gear',       '12-Digit Desk Calculator', '1 unit',    450,  'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&h=400&fit=crop', 15),
  ('Study Gear',       'Hanging Study Light',      '1 unit',    799,  'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=400&fit=crop', 8),
  ('Study Gear',       'Wireless Mouse',           '1 unit',    549,  'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop', 20),
  ('Bottles & Flasks', 'Wood Finish Steel Bottle', '750 ml',    599,  'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400&h=400&fit=crop', 12),
  ('Bottles & Flasks', 'Pastel Steel Bottle',      '600 ml',    349,  'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&h=400&fit=crop', 18),
  ('Bottles & Flasks', 'Insulated Steel Flask',    '500 ml',    699,  'https://placehold.co/400x400/png?text=Insulated+Flask', 10),  -- TEMPORARY image
  ('Room Essentials',  'Laundry Basket',           '35 L',      299,  'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=400&fit=crop', 10),
  ('Room Essentials',  'Wooden Bedside Shelf',     '1 unit',    1199, 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop', 5),
  ('Room Essentials',  'Canvas Tote Bag',          '1 bag',     249,  'https://images.unsplash.com/photo-1572196284554-4e321b0e7e0b?w=400&h=400&fit=crop', 30),
  ('Room Essentials',  'Ceramic Coffee Mug',       '300 ml',    199,  'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop&crop=left', 25)
) AS v(category_name, name, quantity, price, image, stock)
JOIN public.category AS c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM public.products AS p WHERE p.name = v.name AND p.category_id = c.id
);

-- 3. Check: expect 6 categories and 16 products (17 after the manual Table Editor insert).
SELECT
  (SELECT count(*) FROM public.category) AS categories,
  (SELECT count(*) FROM public.products) AS products;
