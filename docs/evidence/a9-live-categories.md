# A9 evidence: live categories on Home

Tested on the iOS Simulator (iPhone 16, iOS 18.6) with Expo Go, Expo SDK 58.
`npx tsc --noEmit` and `npx expo lint` pass.

| # | Scenario | How | Result |
|---|---|---|---|
| 1 | Live categories | Normal `.env` | Six categories from Supabase in id order ([screenshot](../screenshots/a9-live-home.png)) |
| 2 | Database edit shows without a code change | Renamed *Lab Supplies* to *Lab & Science* in Table Editor, then reloaded the app | Card shows "Lab & Science" ([screenshot](../screenshots/a9-renamed.png)); renamed back afterwards |
| 3 | Request error | Started Expo with an invalid publishable key (shell variable overrides `.env`) | "Could not load categories: Invalid API key" ([screenshot](../screenshots/a9-request-error.png)) |
| 4 | Missing configuration | Started Expo with both variables empty | "Supabase is not configured…" message, no crash ([screenshot](../screenshots/a9-missing-config.png)) |
| 5 | Empty catalogue | Pointed the app at a local test server that answers every request with `[]`; the real database was not touched. Server log: `GET /rest/v1/category?select=id%2Cname%2Cimage&order=id.asc` | "No categories available yet." ([screenshot](../screenshots/a9-empty.png)) |
| 6 | Category screen still works | Deep link `/category/8` | Study Gear with its 3 products from the temporary local data ([screenshot](../screenshots/a9-category-local.png)) |
| 7 | Unknown category | Deep link `/category/999` | "Category not found" with Back to Home |

Not re-tested by hand in this run: typing in search, the clear button, and switching tabs.
The headless simulator cannot tap or type. That code did not change in A9.

Only `@supabase/supabase-js` was added. No URL polyfill or storage library was needed: the
client turns off session storage because the app has no sign-in.
