export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  modelUrl?: string;
  ingredients: string[];
  allergens: string[];
  calories: number;
  preparationTime: number;
  isAvailable: boolean;
  rating: number;
  reviews: number;
}

export const mockDishes: Dish[] = [
  {
    id: '1',
    name: 'Truffle Risotto',
    description: 'Creamy arborio rice cooked with authentic black truffle, parmesan, and fresh herbs',
    price: 28.99,
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg',
    ingredients: ['Arborio Rice', 'Black Truffle', 'Parmesan', 'Butter', 'White Wine'],
    allergens: ['Dairy', 'Gluten'],
    calories: 450,
    preparationTime: 25,
    isAvailable: true,
    rating: 4.8,
    reviews: 127
  },
  {
    id: '2',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with lemon herb sauce, served with seasonal vegetables',
    price: 24.99,
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg',
    ingredients: ['Atlantic Salmon', 'Lemon', 'Herbs', 'Seasonal Vegetables'],
    allergens: ['Fish'],
    calories: 380,
    preparationTime: 18,
    isAvailable: true,
    rating: 4.6,
    reviews: 89
  },
  {
    id: '3',
    name: 'Chocolate Soufflé',
    description: 'Rich dark chocolate soufflé with vanilla bean ice cream',
    price: 12.99,
    category: 'Dessert',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    ingredients: ['Dark Chocolate', 'Eggs', 'Sugar', 'Vanilla Ice Cream'],
    allergens: ['Eggs', 'Dairy'],
    calories: 320,
    preparationTime: 30,
    isAvailable: true,
    rating: 4.9,
    reviews: 203
  },
  {
    id: '4',
    name: 'Caesar Salad',
    description: 'Classic romaine lettuce with parmesan, croutons, and house-made caesar dressing',
    price: 14.99,
    category: 'Appetizer',
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg',
    ingredients: ['Romaine Lettuce', 'Parmesan', 'Croutons', 'Caesar Dressing'],
    allergens: ['Dairy', 'Gluten', 'Eggs'],
    calories: 280,
    preparationTime: 10,
    isAvailable: true,
    rating: 4.4,
    reviews: 156
  }
];

export const categories = ['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Pizza'];