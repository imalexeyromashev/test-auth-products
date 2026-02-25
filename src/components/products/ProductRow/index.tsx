import { FiMoreHorizontal, FiPlus, FiImage } from 'react-icons/fi';
import { Checkbox } from '../../common/Checkbox';
import { Button } from '../../common/Button';
import styles from '../ProductsTable/ProductsTable.module.css';

interface Product {
  id: number;
  title: string;
  brand: string;
  sku: string;
  rating: number;
  price: number;
  thumbnail?: string;
}

interface ProductRowProps {
  product: Product;
  selected: boolean;
  onSelect: (id: number, checked: boolean) => void;
}

export const ProductRow = ({ product, selected, onSelect }: ProductRowProps) => {
  const isLowRating = product.rating < 3;

  return (
    <tr>
      <td className={styles.checkbox}>
        <Checkbox 
          checked={selected} 
          onChange={(checked) => onSelect(product.id, checked)}
        />
      </td>
      <td>
        <div className={styles.productInfo}>
          <div className={styles.productImage}>
            {product.thumbnail ? (
              <img src={product.thumbnail} alt={product.title} width={40} height={40} />
            ) : (
              <FiImage size={20} />
            )}
          </div>
          <span>{product.title}</span>
        </div>
      </td>
      <td>{product.brand || '—'}</td>
      <td>{product.sku || '—'}</td>
      <td>
        <div className={styles.rating}>
          <span className={isLowRating ? styles.ratingLow : styles.ratingHigh}>
            {product.rating}
          </span>
          <span style={{ color: '#9ca3af' }}>/5</span>
        </div>
      </td>
      <td>
        <span className={styles.price}>
          {product.price.toLocaleString('ru-RU')}
          <span>₽</span>
        </span>
      </td>
      <td>
        <div className={styles.actions}>
          <Button variant="add">
            <FiPlus size={16} />
          </Button>
          <Button variant="iconCircle">
            <FiMoreHorizontal size={16} />
          </Button>
        </div>
      </td>
    </tr>
  );
};