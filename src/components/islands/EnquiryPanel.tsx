import { useEffect, useState } from 'react';
import { addToQuote, openQuote } from '@/stores/quote';
import { enquiryHref } from '@/lib/enquiry';
import Icon from './Icon';
import QuantityStepper from './QuantityStepper';
import styles from './EnquiryPanel.module.css';

interface Props {
  productId: string;
  name: string;
  image: string;
  href: string;
  inStock: boolean;
  colors: { name: string; hex: string }[];
}

export default function EnquiryPanel({ productId, name, image, href, inStock, colors }: Props) {
  const [color, setColor] = useState<string | undefined>(colors[0]?.name);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    addToQuote({ productId, name, color, image, href }, qty);
    setAdded(true);
    window.setTimeout(openQuote, 380);
  };

  return (
    <div className={styles.root}>
      {colors.length > 0 && (
        <fieldset className={styles.group}>
          <legend className={styles.legend}>
            Colour <span className={styles.value}>{color}</span>
          </legend>
          <div className={styles.swatches}>
            {colors.map((c) => (
              <label key={c.name} className={styles.swatch} title={c.name}>
                <input
                  type="radio"
                  name={`${productId}-colour`}
                  value={c.name}
                  checked={color === c.name}
                  onChange={() => setColor(c.name)}
                />
                <span className={styles.dot} style={{ background: c.hex }} />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className={styles.group}>
        <p className={styles.legend}>Quantity</p>
        <QuantityStepper value={qty} onChange={setQty} label={`Quantity of ${name}`} />
      </div>

      <div className={styles.summary}>
        <div>
          <p className={styles.status}>
            <span className={styles.dotStatus} data-in-stock={inStock} aria-hidden="true" />
            {inStock ? 'Available to order' : 'Ask about availability'}
          </p>
          <p className={styles.fine}>Pricing is shared on request, usually the same day.</p>
        </div>
        <div className={styles.actions}>
          <a
            className={styles.secondary}
            href={enquiryHref([{ name, qty, color }])}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire now
          </a>
          <button type="button" className={styles.cta} onClick={handleAdd} data-added={added} aria-live="polite">
            <span className={styles.ctaLabel}>Get a quote</span>
            <span className={styles.ctaDone}>
              <Icon name="check" size={18} /> Added
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
