import React, { useState, useMemo } from 'react';

// Type for sort direction
export type SortDirection = 'asc' | 'desc' | null;

// Type for sort configuration
export interface SortConfig {
  columnIndex: number;
  direction: SortDirection;
}

// Column configuration interface
export interface Column<T> {
  // Column header text
  header: string;
  
  // Function to extract value from a row
  // Can use keyof T for type safety: accessor: (row: T) => row[keyof T]
  // Or a function for computed values: accessor: (row: T) => row.price * row.quantity
  accessor: (row: T) => any;
  
  // Optional custom render function to format cell content
  render?: (value: any, row: T) => React.ReactNode;
  
  // Optional custom sort function
  // If not provided, default sorting will be used (works for numbers, strings, dates)
  sortFn?: (a: T, b: T) => number;
  
  // Whether this column can be sorted (default: true)
  sortable?: boolean;
  
  // Whether this column can be filtered (default: false)
  filterable?: boolean;
}

// Props for DataTable component
export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  className?: string;
}

function DataTable<T>({ columns, data, className = '' }: DataTableProps<T>) {
  // State for sorting
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  
  // State for filtering - stores filter value for each column index
  const [filters, setFilters] = useState<Record<number, string>>({});

  // Handle column header click for sorting
  const handleSort = (columnIndex: number) => {
    const column = columns[columnIndex];
    
    // Don't sort if column is not sortable
    if (column.sortable === false) {
      return;
    }

    setSortConfig((currentSort) => {
      // If clicking the same column, toggle direction
      if (currentSort?.columnIndex === columnIndex) {
        if (currentSort.direction === 'asc') {
          return { columnIndex, direction: 'desc' };
        } else if (currentSort.direction === 'desc') {
          return null; // Remove sorting
        }
      }
      // New column clicked, start with ascending
      return { columnIndex, direction: 'asc' };
    });
  };

  // Handle filter input change
  const handleFilterChange = (columnIndex: number, value: string) => {
    setFilters((prev) => {
      if (value === '') {
        // Remove filter if empty
        const newFilters = { ...prev };
        delete newFilters[columnIndex];
        return newFilters;
      }
      return { ...prev, [columnIndex]: value };
    });
  };

  // Default sort function - works for numbers, strings, and dates
  const defaultSortFn = (a: any, b: any): number => {
    // Handle null/undefined values
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;

    // Handle dates
    if (a instanceof Date && b instanceof Date) {
      return a.getTime() - b.getTime();
    }

    // Handle numbers
    if (typeof a === 'number' && typeof b === 'number') {
      return a - b;
    }

    // Handle strings
    return String(a).localeCompare(String(b));
  };

  // Process data: filter and sort
  const processedData = useMemo(() => {
    let result = [...data];

    // Apply filters
    const filterKeys = Object.keys(filters);
    if (filterKeys.length > 0) {
      result = result.filter((row) => {
        return filterKeys.every((key) => {
          const columnIndex = Number(key);
          const filterValue = filters[columnIndex].toLowerCase();
          const column = columns[columnIndex];
          const cellValue = column.accessor(row);
          
          // Convert to string and check if it includes the filter value
          return String(cellValue).toLowerCase().includes(filterValue);
        });
      });
    }

    // Apply sorting
    if (sortConfig) {
      const { columnIndex, direction } = sortConfig;
      const column = columns[columnIndex];
      
      result.sort((a, b) => {
        let comparison: number;
        
        // If custom sort function is provided, use it with full row objects
        if (column.sortFn) {
          comparison = column.sortFn(a, b);
        } else {
          // Otherwise, extract values and use default sort function
          const aValue = column.accessor(a);
          const bValue = column.accessor(b);
          comparison = defaultSortFn(aValue, bValue);
        }
        
        // Reverse if descending
        return direction === 'desc' ? -comparison : comparison;
      });
    }

    return result;
  }, [data, filters, sortConfig, columns]);

  // Get sort indicator for a column
  const getSortIndicator = (columnIndex: number) => {
    if (!sortConfig || sortConfig.columnIndex !== columnIndex) {
      return '↕️'; // No sort
    }
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <div className={`data-table-container ${className}`}>
      {/* Filter Row */}
      {(columns.some(col => col.filterable) || Object.keys(filters).length > 0) && (
        <div className="data-table-filters">
          {columns.map((column, index) => (
            <div key={index} className="filter-cell">
              {column.filterable ? (
                <input
                  type="text"
                  placeholder={`Filter ${column.header}...`}
                  value={filters[index] || ''}
                  onChange={(e) => handleFilterChange(index, e.target.value)}
                  className="filter-input"
                />
              ) : (
                <div className="filter-placeholder"></div>
              )}
            </div>
          ))}
        </div>
      )}

      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column, index) => {
              const isSortable = column.sortable !== false;
              const isSorted = sortConfig?.columnIndex === index;
              
              return (
                <th
                  key={index}
                  className={`data-table-header ${isSortable ? 'sortable' : ''} ${isSorted ? 'sorted' : ''}`}
                  onClick={() => isSortable && handleSort(index)}
                  style={{ cursor: isSortable ? 'pointer' : 'default' }}
                >
                  <div className="header-content">
                    <span>{column.header}</span>
                    {isSortable && (
                      <span className="sort-indicator">{getSortIndicator(index)}</span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {processedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="data-table-empty">
                {data.length === 0 ? 'No data available' : 'No results match your filters'}
              </td>
            </tr>
          ) : (
            processedData.map((row, rowIndex) => (
              <tr key={rowIndex} className="data-table-row">
                {columns.map((column, colIndex) => {
                  const value = column.accessor(row);
                  const cellContent = column.render 
                    ? column.render(value, row)
                    : value;
                  
                  return (
                    <td key={colIndex} className="data-table-cell">
                      {cellContent}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
      
      {/* Results count */}
      {Object.keys(filters).length > 0 && (
        <div className="results-count">
          Showing {processedData.length} of {data.length} results
        </div>
      )}
    </div>
  );
}

export default DataTable;
