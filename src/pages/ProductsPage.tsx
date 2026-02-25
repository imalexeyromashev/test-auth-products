import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store';
import { Input } from '../components/common/Input';
import { ProductsHeader } from '../components/products/ProductsHeader';
import { ProductsTable } from '../components/products/ProductsTable';
import { Pagination } from '../components/common/Pagination';
import { AddProductModal } from '../components/products/AddProductModal';
import type { Product, ApiResponse } from '../types/product';
import styles from './ProductsPage.module.css';

const ProductsPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pageSize = 5;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `https://dummyjson.com/products?limit=${pageSize}&skip=${(currentPage - 1) * pageSize}`;
        
        if (searchQuery) {
          url = `https://dummyjson.com/products/search?q=${searchQuery}&limit=${pageSize}&skip=${(currentPage - 1) * pageSize}`;
        }
        
        if (sortField) {
          url += `&sortBy=${sortField}&order=${sortOrder}`;
        }

        const response = await fetch(url);
        const data: ApiResponse = await response.json();
        
        const formattedProducts: Product[] = data.products.map((p) => ({
          id: p.id,
          title: p.title,
          brand: p.brand || '—',
          sku: p.sku || '—',
          rating: p.rating,
          price: p.price,
          thumbnail: p.thumbnail,
        }));

        setProducts(formattedProducts);
        setTotalItems(data.total);
      } catch (error) {
        console.error('Ошибка загрузки:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, searchQuery, sortField, sortOrder, pageSize]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    setTotalItems(prev => prev + 1);
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  };

  const handleRefresh = () => {
    setSearchQuery('');
    setCurrentPage(1);
    setSortField('title');
    setSortOrder('asc');
  };

  if (!isAuthenticated) return null;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.topRow}>
            <h1 className={styles.title}>Товары</h1>
            <div className={styles.searchWrapper}>
              <Input
                withIcon
                placeholder="Найти товар..."
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.productsSection}>
          <ProductsHeader 
            onAdd={handleAddClick} 
            onRefresh={handleRefresh} 
          />
          
          <div className={styles.tableWrapper}>
            <ProductsTable 
              products={products}
              loading={loading}
              onSort={handleSort}
              sortField={sortField}
              sortOrder={sortOrder}
            />
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(totalItems / pageSize)}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddProduct}
      />
    </div>
  );
};

export default ProductsPage;