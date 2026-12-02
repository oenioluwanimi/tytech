import { useStore } from '@nanostores/react';
import { $bagCount, openBag } from '@/stores/bag';
import Icon from './Icon';
import styles from './BagButton.module.css';

export default function BagButton() {
  const count = useStore($bagCount);

  return (
    <button
      type="button"
      className={styles.button}
      onClick={openBag}
      aria-label={count ? `Bag, ${count} item${count === 1 ? '' : 's'}` : 'Bag, empty'}
      aria-haspopup="dialog"
    >
      <Icon name="bag" size={20} />
      {count > 0 && (
        <span className={styles.badge} key={count} aria-hidden="true">
          {count}
        </span>
      )}
    </button>
  );
}
