import { useStore } from '@nanostores/react';
import { $quoteCount, openQuote } from '@/stores/quote';
import Icon from './Icon';
import styles from './QuoteButton.module.css';

export default function QuoteButton() {
  const count = useStore($quoteCount);

  return (
    <button
      type="button"
      className={styles.button}
      onClick={openQuote}
      aria-label={count ? `Quote list, ${count} item${count === 1 ? '' : 's'}` : 'Quote list, empty'}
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
