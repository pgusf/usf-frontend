// src/components/store.js
import { useState, useEffect } from 'react';

const RECENT_KEY = 'px_recent_products';
const CART_KEY = 'px_cart_items';

function getStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStored(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    window.dispatchEvent(new Event('store_change'));
  } catch {}
}

export function addToCart(id, qty = 1) {
  const cart = getStored(CART_KEY, {});
  cart[id] = (cart[id] || 0) + Number(qty);
  setStored(CART_KEY, cart);
}

export function markViewed(id) {
  const current = getStored(RECENT_KEY, []);
  const next = [id, ...current.filter((x) => x !== id)].slice(0, 12);
  setStored(RECENT_KEY, next);
}

export function useStore() {
  const [recent, setRecent] = useState(() => getStored(RECENT_KEY, []));
  const [cart, setCart] = useState(() => getStored(CART_KEY, {}));

  useEffect(() => {
    const onSync = () => {
      setRecent(getStored(RECENT_KEY, []));
      setCart(getStored(CART_KEY, {}));
    };
    window.addEventListener('store_change', onSync);
    window.addEventListener('storage', onSync);
    return () => {
      window.removeEventListener('store_change', onSync);
      window.removeEventListener('storage', onSync);
    };
  }, []);

  const cartCount = Object.values(cart).reduce((a, b) => a + Number(b), 0);

  return { recent, cart, cartCount };
}
