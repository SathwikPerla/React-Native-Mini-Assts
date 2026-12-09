# CampusStore

A mobile browsing app for campus essentials: stationery, snacks, study gear, bottles and room
essentials. It is a browsing interface only, with no cart or checkout.

Built with Expo, React Native, TypeScript and Expo Router.

## Run it

1. Set up the backend in your own Supabase project. Run these in the SQL Editor, in order:
   [`database/schema.sql`](database/schema.sql), [`database/seed.sql`](database/seed.sql),
   then [`database/permissions.sql`](database/permissions.sql). In Data API settings, expose
   `category` and `products`.
2. Copy `.env.example` to `.env` and fill in Project Settings → API Keys:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=<publishable key, sb_publishable_...>
   ```

   Use the publishable key only. `.env` is git-ignored.
3. Start the app:

   ```bash
   npm install
   npx expo start
   ```

   Scan the QR code with Expo Go, or press `i` / `a` for a simulator or emulator. After
   changing `.env`, restart with `npx expo start --clear`.

## Milestones

### Assignment 1: static home screen

- Header with the app name, tagline and campus location, including a `flexDirection: 'row'` row
- Search field with a placeholder (uncontrolled for now)
- Scrollable "Shop by Category" section with a short introduction
- `SafeAreaView` and `StyleSheet.create` styles

| Home | Typing in the search field |
|---|---|
| <img src="docs/screenshots/a1-home.png" width="260" alt="Home screen"> | <img src="docs/screenshots/a1-typing.png" width="260" alt="Search field with text"> |

### Assignment 2: search and data-driven categories

- Controlled search field (`searchQuery` with `useState`), a clear button that appears only when
  there is text, and a "Searching for: …" preview for non-blank input (no filtering yet)
- Typed `Category` data in `src/data/categories.ts` with six campus categories
- Reusable `CategoryCard` with a typed `onPress` callback, shown in a three-column `flexWrap` grid
  with `map` and stable keys
- Tapping a category shows an alert with its name

| Category grid | Search preview |
|---|---|
| <img src="docs/screenshots/a2-grid.png" width="260" alt="Category grid"> | <img src="docs/screenshots/a2-search.png" width="260" alt="Search preview and clear button"> |

### Assignment 3: category navigation

- Root `Stack` with a `(tabs)` group for Home and Explore (native tab bar)
- One dynamic route, `src/app/category/[id].tsx`, for every category
- Home uses `useRouter()` and pushes `{ pathname: '/category/[id]', params: { id } }`
- The screen reads `id` with `useLocalSearchParams`, looks it up with `find`, and sets the header
  title with `category?.name ?? 'Category'`
- An unknown ID such as `/category/999` shows "Category not found" with a way back to Home

| Category screen | Unknown ID |
|---|---|
| <img src="docs/screenshots/a3-category.png" width="260" alt="Category screen"> | <img src="docs/screenshots/a3-not-found.png" width="260" alt="Category not found"> |

### Assignment 4: products and a reusable card

- Typed `Product` data in `src/data/products.ts`; `categoryId` links each product to a category
- `ProductCard` shows image, name (two lines at most), pack size, price in ₹ and an ADD button,
  and reports taps through a typed `onAdd` callback
- The category screen shows only its own products using `filter`, rendered with `ScrollView` and
  `map`
- ADD shows a "cart coming soon" alert naming the product. There is no cart state

| Category products | ADD alert |
|---|---|
| <img src="docs/screenshots/a4-products.png" width="260" alt="Snack products"> | <img src="docs/screenshots/a4-alert.png" width="260" alt="Cart coming soon alert"> |

### Assignment 5: product list

- `FlatList` with `data`, `renderItem`, `keyExtractor`, `numColumns={2}` and `columnWrapperStyle`
- `ListHeaderComponent` with the category name and product count
- `ListEmptyComponent` for a valid category with no products (open Lab Supplies)
- An unknown category ID shows a different "Category not found" view

| Two-column product list | Empty category |
|---|---|
| <img src="docs/screenshots/a5-products.png" width="260" alt="Product list"> | <img src="docs/screenshots/a5-empty.png" width="260" alt="Empty category"> |

### Assignment 6: Supabase database schema

- My own Supabase project with two tables, created by [`database/schema.sql`](database/schema.sql)
- `category`: generated `id` (primary key), unique `name`, `image`, `created_at`
- `products`: generated `id`, `name`, `category_id`, `quantity` (pack size, text),
  `price` (`numeric(10,2)`, must be ≥ 0), `image`, `stock` (default 0, ≥ 0),
  `is_available` (default true), `created_at`
- **One-to-many:** one category has many products; each product has exactly one category.
  `products.category_id` is a foreign key to `category.id`, so a product cannot point to a
  category that does not exist, and a category that still has products cannot be deleted
  (`ON DELETE RESTRICT`)
- RLS is on for both tables with no policies yet, so client roles can read and write nothing.
  Read access comes in A8
- Constraint tests: [`database/schema-tests.sql`](database/schema-tests.sql), results in
  [`docs/evidence/a6-schema-tests.md`](docs/evidence/a6-schema-tests.md)
- The app is unchanged and still uses the local arrays

| Valid insert gets a generated ID | Nothing kept after the tests |
|---|---|
| <img src="docs/screenshots/a6-test-1.png" width="400" alt="Valid insert returning id, stock 0, is_available true"> | <img src="docs/screenshots/a6-test-6.png" width="400" alt="Row counts 0 and 0"> |

### Assignment 7: seed data and SQL queries

- [`database/seed.sql`](database/seed.sql) adds the six original campus categories and 16
  products. Products find their category by name, never by a typed ID, and re-running adds nothing
- One product, *Sticky Notes Pack*, was added by hand in Table Editor
- The catalogue has 17 products: Stationery 4, Snacks 3, Study Gear 3, Bottles & Flasks 3,
  Room Essentials 4, Lab Supplies 0 (kept empty for the app's empty state)
- [`database/queries.sql`](database/queries.sql) covers listing, filtering by category,
  `ILIKE` search, price filter and sort, `JOIN`, count per category with `LEFT JOIN`, and a
  targeted image `UPDATE … RETURNING`
- Results: [`docs/evidence/a7-seed-and-queries.md`](docs/evidence/a7-seed-and-queries.md)
- The app is unchanged and still uses the local arrays

| Products per category | Targeted update changes one row |
|---|---|
| <img src="docs/screenshots/a7-count-per-category.png" width="400" alt="Count per category"> | <img src="docs/screenshots/a7-targeted-update.png" width="400" alt="Update returning one row"> |

### Assignment 8: read-only Data API

- [`database/permissions.sql`](database/permissions.sql) gives `anon` and `authenticated`
  SELECT only on `category` and `products`, keeps RLS on, and adds two read policies: all
  categories, and products where `is_available = true`. There are no write policies
- Checked with [`database/permissions-verify.sql`](database/permissions-verify.sql): read
  true, insert/update/delete false for both roles
- Tested with only the publishable key: four GETs return 200 with the real data, while a
  guest PATCH and POST are denied with 401 (`42501 permission denied`) and the price stays
  unchanged. Switching a product's `is_available` off hides it from public reads
- **Security model:** exposure decides which tables the API can reach, grants decide which
  operations a role may try, and RLS decides which rows it sees. The publishable key is
  public by design; the secret key and database password never go in the app
- Details: [`docs/evidence/a8-api-tests.md`](docs/evidence/a8-api-tests.md). Postman
  collection (empty variables): [`docs/postman/`](docs/postman/)
- The app is unchanged and still uses the local arrays

| Client roles can only read | Guest PATCH denied in Postman |
|---|---|
| <img src="docs/screenshots/a8-privileges.png" width="400" alt="Privilege check"> | <img src="docs/screenshots/a8-postman-patch.png" width="400" alt="Postman PATCH returns 401"> |

### Assignment 9: live categories on Home

- Added `@supabase/supabase-js` (installed with `npx expo install`); no other libraries
- [`utils/supabase.ts`](utils/supabase.ts) creates the client from `EXPO_PUBLIC_SUPABASE_URL`
  and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only). If either is missing it returns
  `null`, and Home shows a readable message instead of crashing. Session storage is off
  because there is no sign-in
- [`.env.example`](.env.example) has empty values; the real `.env` is git-ignored
- `Category` moved to [`src/types/category.ts`](src/types/category.ts)
- Home fetches `id,name,image` once per mount with `useEffect`, converts ids to strings for
  routing, ignores a response that arrives after unmount, and shows loading, error and empty
  states. The `CategoryCard` grid, search preview, clear button, tabs and navigation are unchanged
- **Known limitation (until A10):** the category screen still uses the local product arrays.
  Their ids were changed to match the real database ids (6–11) so navigation from live
  categories still lands on the right products
- Test results: [`docs/evidence/a9-live-categories.md`](docs/evidence/a9-live-categories.md)

| Category renamed in Supabase, no code change | Missing configuration |
|---|---|
| <img src="docs/screenshots/a9-renamed.png" width="260" alt="Lab & Science from the database"> | <img src="docs/screenshots/a9-missing-config.png" width="260" alt="Supabase is not configured message"> |

### Assignment 10: live product catalogue

- `Product` moved to [`src/types/product.ts`](src/types/product.ts) and uses `category_id`
  (was `categoryId`)
- [`category/[id].tsx`](src/app/category/[id].tsx) runs two Supabase queries together with
  `Promise.all`: the category by id (`maybeSingle`) and its products filtered on the server
  (`eq('category_id', id)`). It fetches again whenever the route id changes
- Each result is stored with the id it belongs to, so an old category never shows while a new
  one loads, and late responses are ignored after the id changes or the screen closes
- Loading, request error, "Category not found" (unknown or non-numeric id) and an empty
  category are four separate screens
- ids become strings and `price` becomes a number. Product images come from the database
- Odd product counts get one empty layout cell, so the last card keeps half width. It is
  never a product, and the count shows real products only
- `src/data/` is deleted: every category and product now comes from Supabase
- ADD still shows only a "Cart coming soon" alert, with no cart state
- Test results: [`docs/evidence/a10-live-products.md`](docs/evidence/a10-live-products.md)

| Database change shows in the app | Odd count keeps equal card widths |
|---|---|
| <img src="docs/screenshots/a10-live-update.png" width="260" alt="Snacks with new product and changed price"> | <img src="docs/screenshots/a10-odd-grid.png" width="260" alt="Three snacks, last card half width"> |

## Demo videos

Recorded on the Android emulator (Pixel 6, Expo Go) against my Supabase project:

- [A9: live categories](docs/demo/a9-live-categories.mp4) (32 s), recorded from the
  `assignment-9` tag: live Home, search preview and clear, a category, Back, tabs, unknown id
- [A10: live products](docs/demo/a10-live-products.mp4) (43 s): Stationery, the odd-count
  Snacks grid, the ADD alert, empty Lab Supplies, unknown id, Back to Home

## Architecture

```text
Expo app (React Native)
  └─ utils/supabase.ts  createClient(EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_KEY)
       └─ HTTPS Data API (PostgREST), runs as role anon
            └─ grants: SELECT only  →  RLS policies  →  PostgreSQL tables
```

```text
Root Stack (src/app/_layout.tsx)
├─ (tabs): native tab bar
│   ├─ Home (/)
│   │    └─ useEffect → from('category').select('id,name,image')
│   │         ├─ loading / error / empty message
│   │         └─ CategoryCard → router.push('/category/[id]', { id })
│   └─ Explore (/explore)
└─ category/[id]
     └─ useEffect([id]) → Promise.all
          ├─ from('category') … eq('id', id).maybeSingle()
          └─ from('products') … eq('category_id', id)
               ├─ loading / request error
               ├─ no category → "Category not found" → Back to Home
               └─ FlatList (2 columns, layout cell for odd counts)
                    ├─ no products → empty message
                    └─ ProductCard → ADD → "Cart coming soon" alert
```

## Schema

```text
category                          products
  id          bigint PK (identity)  id           bigint PK (identity)
  name        text, unique          category_id  bigint FK → category.id
  image       text                               (ON DELETE RESTRICT)
  created_at  timestamptz           name, quantity, image  text
                                    price        numeric(10,2) ≥ 0
          1 ───────────────< many   stock        integer ≥ 0, default 0
                                    is_available boolean, default true
                                    created_at   timestamptz
```

## Security model

| Layer | Setting |
|---|---|
| Key in the app | Publishable key only. It is public by design and only identifies the project |
| Exposure | Data API on, `public` schema exposed, automatic exposure of new tables off. `category` and `products` are the only tables in `public` |
| Grants | `anon` and `authenticated` have SELECT only, with no INSERT, UPDATE or DELETE |
| RLS | On for both tables. All categories are readable; products only where `is_available = true` |
| Never in the app or repo | Secret / service_role key, database password, `.env` |

## Folder tree

```text
database/
  schema.sql  schema-tests.sql  seed.sql  queries.sql  permissions.sql  permissions-verify.sql
docs/
  evidence/       test results for A6–A10
  postman/        collection with empty variables
  screenshots/
utils/
  supabase.ts     the Supabase client
src/
  app/
    _layout.tsx           root Stack
    (tabs)/_layout.tsx    Home and Explore tabs
    (tabs)/index.tsx      Home
    (tabs)/explore.tsx    Explore
    category/[id].tsx     one screen for every category
  components/
    CategoryCard.tsx
    ProductCard.tsx
  types/
    category.ts
    product.ts
.env.example
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // refers to Category.id
  quantity: string;    // pack size, not a cart count
  price: number;       // ₹ is added in the UI
};

type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps = { product: Product; onAdd: (product: Product) => void };
```

## Test scenarios

| # | Do this | Expected |
|---|---|---|
| 1 | Open the app | Header, search field and six categories loaded from Supabase |
| 2 | Type `lamp` in search | Clear button and "Searching for: lamp"; categories stay unfiltered |
| 3 | Tap the clear button | Field, preview and button reset |
| 4 | Open Stationery or Room Essentials | 4 products, two per row |
| 5 | Open Snacks, Study Gear or Bottles & Flasks | 3 products; the last card stays half width |
| 6 | Open Lab Supplies | "0 products" and the empty message |
| 7 | Open `/category/999` or `/category/abc` | "Category not found" and Back to Home |
| 8 | Tap ADD | "Cart coming soon" alert naming that product |
| 9 | Change a product in Supabase, reopen its category | The change shows without a code edit |
| 10 | Start with an invalid key | A request error message, not "not found" or empty |
| 11 | Start with `.env` values empty | "Supabase is not configured…" message, no crash |
| 12 | Switch Home / Explore tabs; press Back | Both tabs open; Back returns to the previous screen |

Open a route directly in the iOS simulator with Expo Go:
`xcrun simctl openurl booted "exp://127.0.0.1:8081/--/category/999"`.

**Known limitations:** product images are external URLs (Unsplash and placehold.co). They need a
network connection, and a third-party host can change or remove an image; owned storage is a
later topic. Two products use placehold.co PNG placeholders until real photos are available.
Search is still only a preview and does not filter.
