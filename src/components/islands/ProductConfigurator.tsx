import { useEffect, useState } from 'react';
import { addToBag, openBag } from '@/stores/bag';
import { formatPrice } from '@/lib/format';
import Icon from './Icon';
import QuantityStepper from './QuantityStepper';
import styles from './ProductConfigurator.module.css';

interface Props {
  productId: string;
  name: string;
  price: number;
  image: string;
  href: string;
  inStock: boolean;
  colors: { name: string; hex: string }[];
}

export default function ProductConfigurator({ productId, name, price, image, href, inStock, colors }: Props) {
  const [color, setColor] = useState(colors[0]!.name);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    addToBag({ productId, name, color, price, image, href }, qty);
    setAdded(true);
    window.setTimeout(openBag, 380);
  };

  return (
    <div className={styles.root}>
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

      <div className={styles.group}>
        <p className={styles.legend}>Quantity</p>
        <QuantityStepper value={qty} onChange={setQty} label={`Quantity of ${name}`} />
      </div>

      <div className={styles.summary}>
        <div>
          <p className={styles.total}>{formatPrice(price * qty)}</p>
          <p className={styles.fine}>
            {inStock ? 'In stock · ships in 1–2 business days' : 'Currently unavailable'}
          </p>
        </div>
        <button
          type="button"
          className={styles.cta}
          onClick={handleAdd}
          disabled={!inStock}
          data-added={added}
          aria-live="polite"
        >
          <span className={styles.ctaLabel}>Add to bag</span>
          <span className={styles.ctaDone}>
            <Icon name="check" size={18} /> Added
          </span>
        </button>
      </div>
    </div>
  );
}
