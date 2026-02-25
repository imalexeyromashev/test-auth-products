import type { InputHTMLAttributes as InputHTMLAttributesType } from 'react';
import { FiSearch } from 'react-icons/fi';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributesType<HTMLInputElement> {
  withIcon?: boolean;
}

export const Input = ({ withIcon, className, ...props }: InputProps) => {
  return (
    <div className={styles.inputWrapper}>
      {withIcon && (
        <span className={styles.icon}>
          <FiSearch size={20} />
        </span>
      )}
      <input 
        className={`${styles.input} ${className || ''}`} 
        {...props} 
      />
    </div>
  );
};