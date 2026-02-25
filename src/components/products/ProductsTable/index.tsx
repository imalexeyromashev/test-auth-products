import { useState } from 'react';
import { ProductRow } from '../ProductRow';
import { Checkbox } from '../../common/Checkbox';
import styles from './ProductsTable.module.css';

interface Product {
  id: number;
  title: string;
  brand: string;
  sku: string;
  rating: number;
  price: number;
  thumbnail?: string;
}

interface ProductsTableProps {
  products: Product[];
  loading?: boolean;
  onSort: (field: string) => void;
  sortField: string;
  sortOrder: 'asc' | 'desc';
}

export const ProductsTable = ({ 
  products, 
  loading, 
  onSort,
  sortField,
  sortOrder 
}: ProductsTableProps) => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(products.map(p => p.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedRows(prev => [...prev, id]);
    } else {
      setSelectedRows(prev => prev.filter(rowId => rowId !== id));
    }
  };

  const renderSortIcon = (field: string) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? ' ↑' : ' ↓';
  };

  if (loading) {
    return (
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkbox}></th>
              <th>Наименование</th>
              <th>Вендор</th>
              <th>Артикул</th>
              <th>Оценка</th>
              <th>Цена</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr className={styles.loadingRow}>
              <td colSpan={7}>
                Загрузка товаров...
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkbox}>
              <Checkbox 
                checked={selectedRows.length === products.length && products.length > 0}
                onChange={handleSelectAll}
              />
            </th>
            <th onClick={() => onSort('title')} style={{ cursor: 'pointer' }}>
              Наименование {renderSortIcon('title')}
            </th>
            <th onClick={() => onSort('brand')} style={{ cursor: 'pointer' }}>
              Вендор {renderSortIcon('brand')}
            </th>
            <th onClick={() => onSort('sku')} style={{ cursor: 'pointer' }}>
              Артикул {renderSortIcon('sku')}
            </th>
            <th onClick={() => onSort('rating')} style={{ cursor: 'pointer' }}>
              Оценка {renderSortIcon('rating')}
            </th>
            <th onClick={() => onSort('price')} style={{ cursor: 'pointer' }}>
              Цена {renderSortIcon('price')}
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <ProductRow
              key={product.id}
              product={product}
              selected={selectedRows.includes(product.id)}
              onSelect={handleSelectRow}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};