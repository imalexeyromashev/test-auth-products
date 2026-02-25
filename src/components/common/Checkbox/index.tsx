import { useState, useId } from 'react';
import { FiCheck } from 'react-icons/fi';
import styles from './Checkbox.module.css';

interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  id?: string;
}

export const Checkbox = ({ label, checked = false, onChange, id }: CheckboxProps) => {
  const [isChecked, setIsChecked] = useState(checked);
  const generatedId = useId(); 
  const checkboxId = id || generatedId;

  const handleClick = () => {
    const newValue = !isChecked;
    setIsChecked(newValue);
    onChange?.(newValue);
  };

  return (
    <div className={styles.checkboxWrapper} onClick={handleClick}>
      <div className={`${styles.checkbox} ${isChecked ? styles.checked : ''}`}>
        {isChecked && <FiCheck size={12} color="white" />}
        <input 
          type="checkbox" 
          checked={isChecked} 
          readOnly 
          id={checkboxId}
          aria-hidden="true"
        />
      </div>
      {label && <label htmlFor={checkboxId} className={styles.label}>{label}</label>}
    </div>
  );
};