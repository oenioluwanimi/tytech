import { useEffect, useRef } from 'react';
import { useStore } from '@nanostores/react';
import {
  $bag,
  $bagOpen,
  $bagSubtotal,
  closeBag,
  removeFromBag,
  setQuantity,
} from '@/stores/bag';
import { formatPrice } from '@/lib/format';
import { imageUrl } from '@/lib/images';
import Icon from './Icon';
import QuantityStepper from './QuantityStepper';
import styles from './BagDrawer.module.css';

interface Props {
  checkoutUrl: string;
  freeShippingThreshold: number;
}

export default function BagDrawer({ checkoutUrl, freeShippingThreshold }: Props) {
  const open = useStore($bagOpen);
  const items = useStore($bag);
  const subtotal = useStore($bagSubtotal);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // Lock scroll, move focus in, restore focus on close, and close on Escape.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeBag();
    document.addEventListener('keydown', onKey);

    return () => {
      window.__lenis?.start();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      returnFocus.current?.focus();
    };
  }, [open]);

  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(1, subtotal / freeShippingThreshold);

  return (
    <div className={styles.root} data-open={open} aria-hidden={!open}>
      <div className={styles.scrim} onClick={closeBag} />
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        tabIndex={-1}
        inert={!open}
      >
        <header className={styles.header}>
          <h2 id="bag-title" className={styles.title}>
            Your bag
          </h2>
          <button type="button" className={styles.close} onClick={closeBag} aria-label="Close bag">
            <Icon name="close" size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Your bag is empty.</p>
            <p className={styles.muted}>Find something you'll love using every day.</p>
            <a className={styles.primary} href="/shop" onClick={closeBag}>
              Browse the store
            </a>
          </div>
        ) : (
          <>
            <div className={styles.shipping}>
              <p className={styles.muted}>
                {remaining > 0
                  ? `Add ${formatPrice(remaining)} more for free delivery.`
                  : 'You’ve unlocked free delivery.'}
              </p>
              <div className={styles.meter} role="presentation">
                <span style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>

            <ul className={styles.list} role="list">
              {items.map((item) => (
                <li key={item.key} className={styles.item}>
                  <a href={item.href} className={styles.thumb} onClick={closeBag}>
                    <img src={imageUrl(item.image, { width: 160, ratio: 1 })} alt="" width={80} height={80} loading="lazy" />
                  </a>
                  <div className={styles.meta}>
                    <a href={item.href} className={styles.name} onClick={closeBag}>
                      {item.name}
                    </a>
                    <p className={styles.muted}>{item.color}</p>
                    <div className={styles.row}>
                      <QuantityStepper
                        value={item.qty}
                        onChange={(qty) => setQuantity(item.key, qty)}
                        label={`Quantity of ${item.name}`}
                        compact
                      />
                      <button type="button" className={styles.remove} onClick={() => removeFromBag(item.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className={styles.linePrice}>{formatPrice(item.price * item.qty)}</p>
                </li>
              ))}
            </ul>

            <footer className={styles.footer}>
              <div className={styles.total}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className={styles.fine}>Taxes and delivery calculated at checkout.</p>
              <a className={styles.primary} href={checkoutUrl}>
                Check out
              </a>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
