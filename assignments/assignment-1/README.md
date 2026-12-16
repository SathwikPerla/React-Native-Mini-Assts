# Assignment 1 · CampusStore (milestones 1–5)

The local-data version of the app: home screen, search preview, category navigation and product lists.
Week 3 continues the same Expo app in [assignment-2](../assignment-2/README.md), so the code for these
milestones is kept in the tags `assignment-1` to `assignment-5`. The latest is
[assignment-5](https://github.com/SathwikPerla/React-Native-Mini-Assts/tree/assignment-5).


## Assignment 1: static home screen

- Header with the app name, tagline and campus location, including a `flexDirection: 'row'` row
- Search field with a placeholder (uncontrolled for now)
- Scrollable "Shop by Category" section with a short introduction
- `SafeAreaView` and `StyleSheet.create` styles

| Home | Typing in the search field |
|---|---|
| <img src="screenshots/a1-home.png" width="260" alt="Home screen"> | <img src="screenshots/a1-typing.png" width="260" alt="Search field with text"> |

## Assignment 2: search and data-driven categories

- Controlled search field (`searchQuery` with `useState`), a clear button that appears only when
  there is text, and a "Searching for: …" preview for non-blank input (no filtering yet)
- Typed `Category` data in `src/data/categories.ts` with six campus categories
- Reusable `CategoryCard` with a typed `onPress` callback, shown in a three-column `flexWrap` grid
  with `map` and stable keys
- Tapping a category shows an alert with its name

| Category grid | Search preview |
|---|---|
| <img src="screenshots/a2-grid.png" width="260" alt="Category grid"> | <img src="screenshots/a2-search.png" width="260" alt="Search preview and clear button"> |

## Assignment 3: category navigation

- Root `Stack` with a `(tabs)` group for Home and Explore (native tab bar)
- One dynamic route, `src/app/category/[id].tsx`, for every category
- Home uses `useRouter()` and pushes `{ pathname: '/category/[id]', params: { id } }`
- The screen reads `id` with `useLocalSearchParams`, looks it up with `find`, and sets the header
  title with `category?.name ?? 'Category'`
- An unknown ID such as `/category/999` shows "Category not found" with a way back to Home

| Category screen | Unknown ID |
|---|---|
| <img src="screenshots/a3-category.png" width="260" alt="Category screen"> | <img src="screenshots/a3-not-found.png" width="260" alt="Category not found"> |

## Assignment 4: products and a reusable card

- Typed `Product` data in `src/data/products.ts`; `categoryId` links each product to a category
- `ProductCard` shows image, name (two lines at most), pack size, price in ₹ and an ADD button,
  and reports taps through a typed `onAdd` callback
- The category screen shows only its own products using `filter`, rendered with `ScrollView` and
  `map`
- ADD shows a "cart coming soon" alert naming the product. There is no cart state

| Category products | ADD alert |
|---|---|
| <img src="screenshots/a4-products.png" width="260" alt="Snack products"> | <img src="screenshots/a4-alert.png" width="260" alt="Cart coming soon alert"> |

## Assignment 5: product list

- `FlatList` with `data`, `renderItem`, `keyExtractor`, `numColumns={2}` and `columnWrapperStyle`
- `ListHeaderComponent` with the category name and product count
- `ListEmptyComponent` for a valid category with no products (open Lab Supplies)
- An unknown category ID shows a different "Category not found" view

| Two-column product list | Empty category |
|---|---|
| <img src="screenshots/a5-products.png" width="260" alt="Product list"> | <img src="screenshots/a5-empty.png" width="260" alt="Empty category"> |
