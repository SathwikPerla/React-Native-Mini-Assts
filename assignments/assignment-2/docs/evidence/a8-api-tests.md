# A8 evidence: Data API reads, denied guest writes

Every request uses only the publishable key in the `apikey` header, with no `Authorization`
header, so it runs as the `anon` role. The key and project URL are shown as `<KEY>` / `<URL>`.
Run from the terminal with curl. The same requests are in
[`docs/postman/campusstore.postman_collection.json`](../postman/campusstore.postman_collection.json),
which has empty variables.

## Setup checks

- Data API is enabled (Integrations → Data API, [screenshot](../screenshots/a8-data-api-enabled.png)),
  with API URL `<URL>/rest/v1/`
- Data API settings ([screenshot](../screenshots/a8-data-api-settings.png)): `public` is an
  exposed schema, and **Automatically expose new tables is off**, so a future table is not
  reachable until it is exposed and granted on purpose

- [`database/permissions.sql`](../../database/permissions.sql) ran with "Success. No rows returned"
- Privileges ([`permissions-verify.sql`](../../database/permissions-verify.sql) V3,
  [screenshot](../screenshots/a8-privileges.png)): `anon` and `authenticated` both have
  `can_read` true and `can_insert`, `can_update`, `can_delete` false on both tables
- RLS and policies (V4, [screenshot](../screenshots/a8-rls-policies.png)): `rowsecurity` true
  for both tables; exactly one policy each, both `SELECT` for `{anon,authenticated}`, with
  `true` on category and `(is_available = true)` on products. No write policies

## Reads (all HTTP 200)

| # | Request | Result |
|---|---|---|
| 1 | `GET <URL>/rest/v1/category?select=id,name&order=id.asc` | 6 rows: Stationery 6 … Lab Supplies 11 |
| 2 | `GET <URL>/rest/v1/products?select=id,name,category_id,price,image&order=id.asc` | 17 rows (`content-range: 0-16/*`) |
| 3 | `GET <URL>/rest/v1/products?select=id,name,price&category_id=eq.8` (Study Gear) | Hanging Study Light 799, 12-Digit Desk Calculator 450, Wireless Mouse 549 |
| 4 | `GET <URL>/rest/v1/products?select=id,name,price&price=lt.100&order=price.asc` | Smooth Gel Pen 25, Masala Noodles Bowl 56, Sticky Notes Pack 60, Ruled Notebook 85 |

## Guest writes (denied)

```text
$ curl -i -X PATCH '<URL>/rest/v1/products?name=eq.Ruled%20Notebook' \
    -H 'apikey: <KEY>' -H 'Content-Type: application/json' -d '{"price":85}'
HTTP/2 401
proxy-status: PostgREST; error=42501
{"code":"42501","message":"permission denied for table products", ...}

$ curl -X POST '<URL>/rest/v1/products' -H 'apikey: <KEY>' ... (new product)
HTTP 401

$ curl '<URL>/rest/v1/products?select=id,name,price&name=eq.Ruled%20Notebook' -H 'apikey: <KEY>'
[{"id":11,"name":"Ruled Notebook","price":85.00}]      <- unchanged
```

The PATCH is a no-op (85 → 85), so even a wrongly allowed write would not have changed data.
The denial is a real privilege error (42501), not an empty `[]` result. That matters: with an
UPDATE grant but no UPDATE policy, PostgREST would answer 200 with `[]`, which only looks safe.

## Postman

The same guest PATCH sent from Postman (collection variables filled in Postman; the copy in this repo has empty values)
returned **401 Unauthorized** with `42501 permission denied for table products`
([screenshot](../screenshots/a8-postman-patch.png)). A GET afterwards still showed Ruled
Notebook at ₹85.

## Hidden product (`is_available`)

| Step | Public API result |
|---|---|
| Wireless Mouse (id 21) set `is_available = false` in Table Editor | Study Gear returns 2 products; `name=eq.Wireless Mouse` returns `[]`; total `content-range: 0-15/16` |
| Set back to `true` | `name=eq.Wireless Mouse` returns id 21; total `content-range: 0-16/17` |

The row was never deleted: the RLS policy `is_available = true` hid it from `anon`.

## Three layers, in plain words

- **Table exposure** decides whether the Data API can reach a table at all.
- **Grants** decide which operations a role may try. Here, `anon` and `authenticated` get
  SELECT only, and that is why the PATCH failed with 42501 before RLS was even checked.
- **RLS policies** decide which rows a permitted read returns. Categories use `USING (true)`;
  products use `USING (is_available = true)`.

## Why only the publishable key is in the client

The publishable key ships inside the app bundle, so anyone can read it. It only identifies
the project. What a request can actually do is limited by grants and RLS, as the denied PATCH
shows. The secret / service_role key bypasses RLS, and the database password gives full direct
database access. Either one in a mobile app would let anyone rewrite the catalogue, so they
never leave the dashboard.
