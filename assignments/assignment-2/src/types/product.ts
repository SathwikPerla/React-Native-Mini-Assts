// Matches the products table. ids are stored as strings (route params are strings),
// price as a number (the database sends numeric values that the app normalizes).
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string; // pack size, e.g. '200 g', not a cart count
  price: number;
};
