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
      sortable: true,
      filterable: true,
    },
    {
      header: 'Name',
      accessor: (user) => user.name,
      sortable: true,
      filterable: true, // Enable filtering for name column
    },
    {
      header: 'Email',
      accessor: (user) => user.email,
      sortable: true,
      filterable: true, // Enable filtering for email column
    },
    {
      header: 'Age',
      accessor: (user) => user.age,
      sortable: true,
      filterable: false,
      // Custom render function to add "years old" text
      render: (age) => `${age} years old`,
    },
    {
      header: 'Role',
      accessor: (user) => user.role,
      sortable: true,
      filterable: true, // Enable filtering for role column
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
      sortable: true,
      filterable: true, // Enable filtering for order ID
    },
    {
      header: 'Product',
      accessor: (order) => order.productName,
      sortable: true,
      filterable: true, // Enable filtering for product name
    },
    {
      header: 'Quantity',
      accessor: (order) => order.quantity,
      sortable: true,
      filterable: false,
    },
    {
      header: 'Price',
      accessor: (order) => order.price,
      sortable: true,
      filterable: false,
      // Custom render function to format price as currency
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      header: 'Total',
      accessor: (order) => order.price * order.quantity,
      sortable: true,
      filterable: false,
      // Custom sort function for Total column (sorts by calculated total)
      sortFn: (a, b) => {
        const totalA = a.price * a.quantity;
        const totalB = b.price * b.quantity;
        return totalA - totalB;
      },
      // Custom render function to calculate and format total
      render: (total) => (
        <strong className="total-amount">${total.toFixed(2)}</strong>
      ),
    },
    {
      header: 'Order Date',
      accessor: (order) => order.orderDate,
      sortable: true,
      filterable: false,
      // Custom sort function for dates
      sortFn: (a, b) => {
        return a.orderDate.getTime() - b.orderDate.getTime();
      },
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
      sortable: true,
      filterable: true, // Enable filtering for status
      // Custom sort function to sort by status priority
      sortFn: (a, b) => {
        const statusOrder = { pending: 1, completed: 2, cancelled: 3 };
        return statusOrder[a.status] - statusOrder[b.status];
      },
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
        <p>This demonstrates a reusable DataTable component with sorting and filtering!</p>
        <p className="instructions">
          💡 <strong>Tip:</strong> Click column headers to sort. Use filter inputs to search. 
          Click again to reverse sort, and click a third time to remove sorting.
        </p>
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
