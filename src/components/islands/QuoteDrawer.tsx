import { useEffect, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { $quote, $quoteOpen, closeQuote, removeFromQuote, setQuantity } from '@/stores/quote';
import { enquiryChannel, enquiryHref } from '@/lib/enquiry';
import { imageUrl } from '@/lib/images';
import Icon from './Icon';
import QuantityStepper from './QuantityStepper';
import styles from './QuoteDrawer.module.css';

interface Props {
  delivery: { title: string; body: string };
  warranty: string;
}

export default function QuoteDrawer({ delivery, warranty }: Props) {
  const open = useStore($quoteOpen);
  const items = useStore($quote);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // Lock scroll, move focus in, restore focus on close, and close on Escape.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeQuote();
    document.addEventListener('keydown', onKey);

    return () => {
      window.__lenis?.start();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      returnFocus.current?.focus();
    };
  }, [open]);

  const requestHref = enquiryHref(items.map(({ name, qty, color }) => ({ name, qty, color })));

  return (
    <div className={styles.root} data-open={open} aria-hidden={!open}>
      <div className={styles.scrim} onClick={closeQuote} />
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        tabIndex={-1}
        inert={!open}
      >
        <header className={styles.header}>
          <h2 id="quote-title" className={styles.title}>
            Your quote list
          </h2>
          <button type="button" className={styles.close} onClick={closeQuote} aria-label="Close quote list">
            <Icon name="close" size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Nothing here yet.</p>
            <p className={styles.muted}>Add the devices and instruments you're interested in and we'll send you a quote.</p>
            <a className={styles.primary} href="/shop" onClick={closeQuote}>
              Browse the store
            </a>
          </div>
        ) : (
          <>
            <ul className={styles.list} role="list">
              {items.map((item) => (
                <li key={item.key} className={styles.item}>
                  <a href={item.href} className={styles.thumb} onClick={closeQuote}>
                    <img src={imageUrl(item.image, { width: 160, ratio: 1 })} alt="" width={80} height={80} loading="lazy" />
                  </a>
                  <div className={styles.meta}>
                    <a href={item.href} className={styles.name} onClick={closeQuote}>
                      {item.name}
                    </a>
                    {item.color && <p className={styles.muted}>{item.color}</p>}
                    <div className={styles.row}>
                      <QuantityStepper
                        value={item.qty}
                        onChange={(qty) => setQuantity(item.key, qty)}
                        label={`Quantity of ${item.name}`}
                        compact
                      />
                      <button type="button" className={styles.remove} onClick={() => removeFromQuote(item.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className={styles.footer}>
              <ul className={styles.assurances} role="list">
                <li>
                  <Icon name="truck" size={18} />
                  <span>
                    <strong>{delivery.title}.</strong> {delivery.body}
                  </span>
                </li>
                <li>
                  <Icon name="shield" size={18} />
                  <span>
                    <strong>{warranty}</strong> on every product.
                  </span>
                </li>
              </ul>
              <a className={styles.primary} href={requestHref} target="_blank" rel="noopener noreferrer">
                Request a quote
              </a>
              <p className={styles.fine}>Opens {enquiryChannel} with your list filled in. We'll reply with pricing and availability.</p>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
