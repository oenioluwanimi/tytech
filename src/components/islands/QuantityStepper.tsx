import Icon from './Icon';
import styles from './QuantityStepper.module.css';

interface Props {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  compact?: boolean;
}

export default function QuantityStepper({ value, onChange, label, min = 1, max = 10, compact = false }: Props) {
  return (
    <div className={styles.stepper} data-compact={compact} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Icon name="minus" size={compact ? 14 : 16} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Icon name="plus" size={compact ? 14 : 16} />
      </button>
    </div>
  );
}
