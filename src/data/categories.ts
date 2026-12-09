import type { Category } from '@/types/category';

// TEMPORARY (A9): Home now loads categories from Supabase. This list is still used by the
// category screen until A10, so its ids match the real database ids (6-11).

export const categories: Category[] = [
  {
    id: '6',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop',
  },
  {
    id: '7',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop',
  },
  {
    id: '8',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
  },
  {
    id: '9',
    name: 'Bottles & Flasks',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
  },
  {
    id: '10',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop',
  },
  {
    id: '11',
    name: 'Lab Supplies',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=400&fit=crop',
  },
];
