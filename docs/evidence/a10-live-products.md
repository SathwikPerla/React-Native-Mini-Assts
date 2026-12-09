# A10 evidence: live product catalogue

Tested on the iOS Simulator (iPhone 16, iOS 18.6) with Expo Go, Expo SDK 58. Routes were opened
with deep links (`xcrun simctl openurl booted "exp://127.0.0.1:8081/--/category/<id>"`).
`npx tsc --noEmit` and `npx expo lint` pass. `src/data/` is deleted, and nothing imports it.

| # | Scenario | Result |
|---|---|---|
| 1 | Stationery (id 6) | 4 products, including the manually added Sticky Notes Pack ([screenshot](../screenshots/a10-stationery.png)) |
| 2 | Snacks (id 7), odd count | 3 products; the last card stays half width; the header says "3 products" ([screenshot](../screenshots/a10-odd-grid.png)) |
| 3 | Bottles & Flasks (9), Room Essentials (10) | Opened, with only their own products |
| 4 | Lab Supplies (id 11), valid but empty | "0 products" and "No products in … yet" ([screenshot](../screenshots/a10-empty.png)) |
| 5 | `/category/999`, valid number but no row | `maybeSingle` returns null, so "Category not found" ([screenshot](../screenshots/a10-not-found.png)) |
| 6 | `/category/abc`, not a number | "Category not found", without a request |
| 7 | Request failure (Expo started with an invalid key) | "Could not load this category: Invalid API key", distinct from not found and empty ([screenshot](../screenshots/a10-request-error.png)) |
| 8 | Live update | In Table Editor: Choco Nut Bars 150 → 140, and a new *Trail Mix Pack* added to Snacks. Reopened Snacks: 4 products, ₹140 and the new product ([screenshot](../screenshots/a10-live-update.png)). Both test edits were undone afterwards |
| 9 | Switching categories | Opened 6 → 7 → 9 → 10 → 11 → 999 in a row. Each screen showed only its own data, and the Back label named the previous category |

Not tested by hand in this run, because the headless simulator cannot tap: the ADD alert, the
Back button, search typing and tab switching. The ADD handler and alert text did not change
since A4.

Known limitation: product images are third-party URLs and need a network connection.
