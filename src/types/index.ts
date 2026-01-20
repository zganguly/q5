/**
 * User data type
 */
export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
}

/**
 * Order data type
 */
export interface Order {
  id: string;
  productName: string;
  quantity: number;
  price: number;
  orderDate: Date;
  status: 'pending' | 'completed' | 'cancelled';
}
