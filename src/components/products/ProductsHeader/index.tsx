import { FiPlus, FiRefreshCw } from 'react-icons/fi';
import { Button } from '../../common/Button';
import styles from './ProductsHeader.module.css';

interface ProductsHeaderProps {
  onAdd: () => void;
  onRefresh: () => void;
}

export const ProductsHeader = ({ onAdd, onRefresh }: ProductsHeaderProps) => {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>Все позиции</h2>
      <div className={styles.actions}>
        <Button variant="icon" onClick={onRefresh} title="Обновить список">
          <FiRefreshCw size={18} />
        </Button>
        <Button variant="add" onClick={onAdd} title="Добавить товар">
          <FiPlus size={18} />
        </Button>
      </div>
    </div>
  );
};