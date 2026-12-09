export type Product = {
  id: string;
  // Links the product to a Category id (database id as a string).
  categoryId: string;
  name: string;
  // A plain number; the ₹ sign is added by the UI.
  price: number;
  // Pack size shown on the card, not a cart count.
  quantity: string;
  image: string;
};

// TEMPORARY (A9): local products until A10. categoryId values match the database ids.
// Lab Supplies (category '11') has no products yet, on purpose.
export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: '6',
    name: 'Ruled Notebook',
    price: 85,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop',
  },
  {
    id: 'p2',
    categoryId: '6',
    name: 'Smooth Gel Pen',
    price: 25,
    quantity: '1 pen',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=400&fit=crop',
  },
  {
    id: 'p3',
    categoryId: '6',
    name: 'Metal Body Ball Pen',
    price: 120,
    quantity: '1 pen',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=400&fit=crop',
  },
  // Snacks
  {
    id: 'p4',
    categoryId: '7',
    name: 'Roasted Almonds',
    price: 180,
    quantity: '200 g',
    image: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&h=400&fit=crop',
  },
  {
    id: 'p5',
    categoryId: '7',
    name: 'Choco Nut Bars',
    price: 150,
    quantity: '3 bars',
    image: 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=400&h=400&fit=crop',
  },
  {
    id: 'p6',
    categoryId: '7',
    name: 'Masala Noodles Bowl',
    price: 56,
    quantity: '1 serving',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop',
  },
  // Study Gear
  {
    id: 'p7',
    categoryId: '8',
    name: '12-Digit Desk Calculator',
    price: 450,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&h=400&fit=crop',
  },
  {
    id: 'p8',
    categoryId: '8',
    name: 'Hanging Study Light',
    price: 799,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=400&fit=crop',
  },
  {
    id: 'p9',
    categoryId: '8',
    name: 'Wireless Mouse',
    price: 549,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
  },
  // Bottles & Flasks
  {
    id: 'p10',
    categoryId: '9',
    name: 'Wood Finish Steel Bottle',
    price: 599,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400&h=400&fit=crop',
  },
  {
    id: 'p11',
    categoryId: '9',
    name: 'Pastel Steel Bottle',
    price: 349,
    quantity: '600 ml',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&h=400&fit=crop',
  },
  // Room Essentials
  {
    id: 'p13',
    categoryId: '10',
    name: 'Laundry Basket',
    price: 299,
    quantity: '35 L',
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=400&fit=crop',
  },
  {
    id: 'p14',
    categoryId: '10',
    name: 'Wooden Bedside Shelf',
    price: 1199,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop',
  },
  {
    id: 'p15',
    categoryId: '10',
    name: 'Canvas Tote Bag',
    price: 249,
    quantity: '1 bag',
    image: 'https://images.unsplash.com/photo-1572196284554-4e321b0e7e0b?w=400&h=400&fit=crop',
  },
  {
    id: 'p12',
    categoryId: '10',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '300 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop&crop=left',
  },
];
