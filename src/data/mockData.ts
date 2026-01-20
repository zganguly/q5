import { User, Order } from '../types';

/**
 * Sample user data for demonstration
 */
export const sampleUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 32, role: 'Designer' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 45, role: 'Manager' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 26, role: 'Developer' },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 30, role: 'Designer' },
  { id: 6, name: 'Emily Clark', email: 'emily@example.com', age: 29, role: 'Product Owner' },
  { id: 7, name: 'James Miller', email: 'james@example.com', age: 40, role: 'Manager' },
  { id: 8, name: 'Sophia Turner', email: 'sophia@example.com', age: 27, role: 'Developer' },
  { id: 9, name: 'Michael Scott', email: 'michael@example.com', age: 50, role: 'Manager' },
  { id: 10, name: 'Jessica Lee', email: 'jessica@example.com', age: 24, role: 'Designer' },
  { id: 11, name: 'Angela Martin', email: 'angela@example.com', age: 35, role: 'Product Owner' },
  { id: 12, name: 'Steven Harris', email: 'steven@example.com', age: 37, role: 'Developer' },
  { id: 13, name: 'Madison Walker', email: 'madison@example.com', age: 33, role: 'Designer' },
  { id: 14, name: 'Ryan Cooper', email: 'ryan@example.com', age: 31, role: 'Developer' },
  { id: 15, name: 'Natalie Young', email: 'natalie@example.com', age: 22, role: 'Designer' },
  { id: 16, name: 'Kevin Baker', email: 'kevin@example.com', age: 38, role: 'Manager' },
  { id: 17, name: 'Laura Allen', email: 'laura@example.com', age: 29, role: 'Product Owner' },
  { id: 18, name: 'David Evans', email: 'david@example.com', age: 43, role: 'Developer' },
  { id: 19, name: 'Grace Hill', email: 'grace@example.com', age: 27, role: 'Designer' },
  { id: 20, name: 'Brian Wood', email: 'brian@example.com', age: 36, role: 'Manager' },
];

/**
 * Sample order data for demonstration
 */
export const sampleOrders: Order[] = [
  { 
    id: 'ORD-001', 
    productName: 'Laptop', 
    quantity: 1, 
    price: 999.99, 
    orderDate: new Date('2024-01-15'),
    status: 'completed' 
  },
  { 
    id: 'ORD-002', 
    productName: 'Mouse', 
    quantity: 2, 
    price: 29.99, 
    orderDate: new Date('2024-01-20'),
    status: 'pending' 
  },
  { 
    id: 'ORD-003', 
    productName: 'Keyboard', 
    quantity: 1, 
    price: 79.99, 
    orderDate: new Date('2024-01-22'),
    status: 'completed' 
  },
  { 
    id: 'ORD-004', 
    productName: 'Monitor', 
    quantity: 1, 
    price: 299.99, 
    orderDate: new Date('2024-01-25'),
    status: 'cancelled' 
  },
  { 
    id: 'ORD-005', 
    productName: 'Headphones', 
    quantity: 3, 
    price: 49.99, 
    orderDate: new Date('2024-01-28'),
    status: 'pending' 
  },
  { 
    id: 'ORD-006', 
    productName: 'Desk Chair', 
    quantity: 2, 
    price: 199.99, 
    orderDate: new Date('2024-02-01'),
    status: 'completed' 
  },
  { 
    id: 'ORD-007', 
    productName: 'Webcam', 
    quantity: 1, 
    price: 89.99, 
    orderDate: new Date('2024-02-02'),
    status: 'pending' 
  },
  { 
    id: 'ORD-008', 
    productName: 'USB-C Cable', 
    quantity: 4, 
    price: 19.99, 
    orderDate: new Date('2024-02-03'),
    status: 'completed' 
  },
  { 
    id: 'ORD-009', 
    productName: 'Phone Stand', 
    quantity: 2, 
    price: 14.99, 
    orderDate: new Date('2024-02-08'),
    status: 'cancelled' 
  },
  { 
    id: 'ORD-010', 
    productName: 'Portable SSD', 
    quantity: 1, 
    price: 149.99, 
    orderDate: new Date('2024-02-10'),
    status: 'pending' 
  },
  { 
    id: 'ORD-011', 
    productName: 'Bluetooth Speaker', 
    quantity: 2, 
    price: 59.99, 
    orderDate: new Date('2024-02-13'),
    status: 'completed' 
  },
  { 
    id: 'ORD-012', 
    productName: 'Smartwatch', 
    quantity: 1, 
    price: 199.99, 
    orderDate: new Date('2024-02-15'),
    status: 'pending' 
  },
  { 
    id: 'ORD-013', 
    productName: 'Fitness Tracker', 
    quantity: 3, 
    price: 69.99, 
    orderDate: new Date('2024-02-16'),
    status: 'completed' 
  },
  { 
    id: 'ORD-014', 
    productName: 'Gaming Mouse', 
    quantity: 2, 
    price: 49.99, 
    orderDate: new Date('2024-02-19'),
    status: 'cancelled' 
  },
  { 
    id: 'ORD-015', 
    productName: 'Mechanical Keyboard', 
    quantity: 1, 
    price: 129.99, 
    orderDate: new Date('2024-02-22'),
    status: 'pending' 
  },
  { 
    id: 'ORD-016', 
    productName: 'Wireless Charger', 
    quantity: 5, 
    price: 39.99, 
    orderDate: new Date('2024-02-25'),
    status: 'completed' 
  },
  { 
    id: 'ORD-017', 
    productName: 'Tablet', 
    quantity: 1, 
    price: 399.99, 
    orderDate: new Date('2024-02-28'),
    status: 'pending' 
  },
  { 
    id: 'ORD-018', 
    productName: 'Microphone', 
    quantity: 2, 
    price: 89.99, 
    orderDate: new Date('2024-03-01'),
    status: 'completed' 
  },
  { 
    id: 'ORD-019', 
    productName: 'Docking Station', 
    quantity: 1, 
    price: 159.99, 
    orderDate: new Date('2024-03-05'),
    status: 'cancelled' 
  },
  { 
    id: 'ORD-020', 
    productName: 'Power Bank', 
    quantity: 3, 
    price: 39.99, 
    orderDate: new Date('2024-03-07'),
    status: 'pending' 
  }
];
