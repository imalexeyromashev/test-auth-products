import { useState } from 'react';
import { Button } from '../../common/Button';
import toast from 'react-hot-toast';
import styles from './AddProductModal.module.css';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (product: {
    id: number;
    title: string;
    brand: string;
    sku: string;
    price: number;
    rating: number;
    thumbnail: string;
  }) => void;
}

interface FormData {
  title: string;
  price: string;
  brand: string;
  sku: string;
}

interface FormErrors {
  title: string;
  price: string;
}

export const AddProductModal = ({ isOpen, onClose, onAdd }: AddProductModalProps) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    price: '',
    brand: '',
    sku: '',
  });
  
  const [errors, setErrors] = useState<FormErrors>({
    title: '',
    price: '',
  });

  if (!isOpen) return null;

  const validateForm = (): boolean => {
    const newErrors: FormErrors = { title: '', price: '' };
    let isValid = true;

    if (!formData.title.trim()) {
      newErrors.title = 'Наименование обязательно';
      isValid = false;
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Цена обязательна';
      isValid = false;
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Введите корректную цену';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const newProduct = {
      id: Date.now(), 
      title: formData.title.trim(),
      brand: formData.brand.trim() || '—',
      sku: formData.sku.trim() || `SKU-${Date.now()}`,
      price: Number(formData.price),
      rating: 0, 
      thumbnail: '', 
    };

    onAdd(newProduct);
    toast.success('Товар успешно добавлен');
    
    setFormData({ title: '', price: '', brand: '', sku: '' });
    setErrors({ title: '', price: '' });
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Добавить товар</h2>
        
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>
              Наименование <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
              className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
              placeholder="Введите название товара"
              autoFocus
            />
            {errors.title && <span className={styles.errorText}>{errors.title}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              Цена <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              value={formData.price}
              onChange={(e) => {
                setFormData({ ...formData, price: e.target.value });
                if (errors.price) setErrors({ ...errors, price: '' });
              }}
              className={`${styles.input} ${errors.price ? styles.inputError : ''}`}
              placeholder="Введите цену в рублях"
            />
            {errors.price && <span className={styles.errorText}>{errors.price}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Вендор</label>
            <input
              type="text"
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              className={styles.input}
              placeholder="Введите название бренда"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Артикул</label>
            <input
              type="text"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              className={styles.input}
              placeholder="Введите артикул"
            />
          </div>

          <div className={styles.actions}>
            <Button variant="secondary" onClick={onClose} type="button">
              Отмена
            </Button>
            <Button type="submit">
              Добавить товар
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};