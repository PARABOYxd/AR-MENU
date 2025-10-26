import { Dish } from './dishes';

export interface OrderItem {
  dishId: string;
  quantity: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  tableNumber: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
  customerName?: string;
  specialRequests?: string;
}

export const mockOrders: Order[] = [
  {
    id: '1',
    tableNumber: 'A1',
    items: [
      { dishId: '1', quantity: 2 },
      { dishId: '2', quantity: 1 }
    ],
    status: 'preparing',
    totalAmount: 82.97,
    createdAt: new Date('2025-01-02T18:30:00'),
    updatedAt: new Date('2025-01-02T18:35:00'),
    customerName: 'John Smith'
  },
  {
    id: '2',
    tableNumber: 'B3',
    items: [
      { dishId: '3', quantity: 3 },
      { dishId: '4', quantity: 2 }
    ],
    status: 'ready',
    totalAmount: 68.95,
    createdAt: new Date('2025-01-02T19:15:00'),
    updatedAt: new Date('2025-01-02T19:45:00'),
    customerName: 'Sarah Johnson'
  },
  {
    id: '3',
    tableNumber: 'C2',
    items: [
      { dishId: '1', quantity: 1 },
      { dishId: '4', quantity: 1 }
    ],
    status: 'served',
    totalAmount: 43.98,
    createdAt: new Date('2025-01-02T17:45:00'),
    updatedAt: new Date('2025-01-02T18:15:00'),
    customerName: 'Mike Wilson'
  }
];