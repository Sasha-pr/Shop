import { useEffect, useMemo, useReducer, useState } from 'react';
import { findProduct } from '../data/products';
import { validatePromo } from '../utils/validators';

const STORAGE_KEY = 'shopco-cart';
const PROMO_CODE = 'SHOP20';
const PROMO_RATE = 0.2;
const DELIVERY_FEE = 15;
export const MAX_QTY = 10;

// A line is identified by product + size + colour, so the same product in
// two sizes is two separate lines (the old code used product.id and clashed).
export const lineKey = (l) => `${l.productId}-${l.size}-${l.color}`;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((l) => findProduct(l.productId)) : [];
  } catch {
    return []; // storage blocked or corrupted: start with an empty cart
  }
}

function reducer(lines, action) {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.line);
      return lines.some((l) => lineKey(l) === key)
        ? lines.map((l) =>
            lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + action.line.qty) } : l,
          )
        : [...lines, { ...action.line, qty: Math.min(MAX_QTY, action.line.qty) }];
    }
    case 'qty':
      return lines.map((l) =>
        lineKey(l) === action.key
          ? { ...l, qty: Math.min(MAX_QTY, Math.max(1, l.qty + action.delta)) }
          : l,
      );
    case 'remove':
      return lines.filter((l) => lineKey(l) !== action.key);
    case 'clear':
      return [];
    default:
      return lines;
  }
}

export function useCart() {
  const [stored, dispatch] = useReducer(reducer, undefined, load);
  const [promo, setPromo] = useState({ code: '', applied: false, error: '' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      /* storage unavailable: the cart simply won't survive a reload */
    }
  }, [stored]);

  // The cart stores ids only; products are looked up so prices never go stale.
  const lines = useMemo(
    () => stored.map((l) => ({ ...l, key: lineKey(l), product: findProduct(l.productId) })),
    [stored],
  );

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const discount = promo.applied ? Math.round(subtotal * PROMO_RATE) : 0;
  const delivery = lines.length ? DELIVERY_FEE : 0;

  const applyPromo = (code) => {
    // `error` is a translation key, so the message follows the UI language.
    const emptyError = validatePromo(code);
    const ok = !emptyError && code.trim().toUpperCase() === PROMO_CODE;
    setPromo({
      code,
      applied: ok,
      error: ok ? '' : emptyError || 'cart.promoInvalid',
    });
  };

  return {
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal,
    discount,
    delivery,
    total: Math.max(0, subtotal - discount + delivery),
    promo,
    setPromoCode: (code) => setPromo((p) => ({ ...p, code, error: '' })),
    applyPromo,
    discountPercent: PROMO_RATE * 100,
    add: (product, qty, size, color) =>
      dispatch({ type: 'add', line: { productId: product.id, qty, size, color } }),
    changeQty: (key, delta) => dispatch({ type: 'qty', key, delta }),
    remove: (key) => dispatch({ type: 'remove', key }),
    clear: () => dispatch({ type: 'clear' }),
  };
}
