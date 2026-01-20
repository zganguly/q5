import { useState } from 'react';
import DataTable, { Column } from './components/DataTable';
import { User, Order } from './types';
import { sampleUsers, sampleOrders } from './data/mockData';
import './App.css';

function App() {
  // State to toggle between Users and Orders table
  const [activeTable, setActiveTable] = useState<'users' | 'orders'>('users');

  // Column configuration for Users table
  const userColumns: Column<User>[] = [
    {
      header: 'ID',
      accessor: (user) => user.id,
    },
    {
      header: 'Name',
      accessor: (user) => user.name,
    },
    {
      header: 'Email',
      accessor: (user) => user.email,
    },
    {
      header: 'Age',
      accessor: (user) => user.age,
      // Custom render function to add "years old" text
      render: (age) => `${age} years old`,
    },
    {
      header: 'Role',
      accessor: (user) => user.role,
      // Custom render function to style the role badge
      render: (role) => (
        <span className="role-badge">{role}</span>
      ),
    },
  ];

  // Column configuration for Orders table
  const orderColumns: Column<Order>[] = [
    {
      header: 'Order ID',
      accessor: (order) => order.id,
    },
    {
      header: 'Product',
      accessor: (order) => order.productName,
    },
    {
      header: 'Quantity',
      accessor: (order) => order.quantity,
    },
    {
      header: 'Price',
      accessor: (order) => order.price,
      // Custom render function to format price as currency
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      header: 'Total',
      accessor: (order) => order.price * order.quantity,
      // Custom render function to calculate and format total
      render: (total) => (
        <strong className="total-amount">${total.toFixed(2)}</strong>
      ),
    },
    {
      header: 'Order Date',
      accessor: (order) => order.orderDate,
      // Custom render function to format date
      render: (date) => date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
    },
    {
      header: 'Status',
      accessor: (order) => order.status,
      // Custom render function to style status with colors
      render: (status) => {
        const statusClass = `status-badge status-${status}`;
        const statusText = status.charAt(0).toUpperCase() + status.slice(1);
        return <span className={statusClass}>{statusText}</span>;
      },
    },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>Generic DataTable Component Demo</h1>
        <p>This demonstrates a reusable DataTable component that works with any data type!</p>
      </header>

      <div className="table-selector">
        <button
          onClick={() => setActiveTable('users')}
          className={activeTable === 'users' ? 'active' : ''}
        >
          Show Users Table
        </button>
        <button
          onClick={() => setActiveTable('orders')}
          className={activeTable === 'orders' ? 'active' : ''}
        >
          Show Orders Table
        </button>
      </div>

      <div className="table-section">
        {activeTable === 'users' ? (
          <div>
            <h2>Users Table</h2>
            <DataTable<User> columns={userColumns} data={sampleUsers} />
          </div>
        ) : (
          <div>
            <h2>Orders Table</h2>
            <DataTable<Order> columns={orderColumns} data={sampleOrders} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
