import type { ButtonHTMLAttributes as ButtonHTMLAttributesType } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributesType<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'icon' | 'iconCircle' | 'add';
  size?: 'medium' | 'small';
}

export const Button = ({ 
  variant = 'primary', 
  size = 'medium',
  children, 
  className,
  ...props 
}: ButtonProps) => {
  const variantClass = styles[variant] || styles.primary;
  const sizeClass = styles[size];

  return (
    <button
      className={`${styles.button} ${variantClass} ${sizeClass} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};