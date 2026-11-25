// src/components/ProductCard.jsx
import React from 'react';
import Link from './AppLink';
import Icon from './Icon';
import ProductArt from './ProductArt';
import { money } from '../data/products';
import { addToCart } from './store';

export default function ProductCard({ p }) {
  if (!p) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(p.id, 1);
  };

  const isStock = p.stock === 'In stock';

  return (
    <article className="pc">
      <Link to={`/product/${p.id}`} className="pc-img">
        {p.img ? (
          <img src={p.img} alt={p.name} loading="lazy" />
        ) : (
          <ProductArt type={p.art} label={p.size} />
        )}
        {p.stock && (
          <span className={`pc-badge ${isStock ? 'ok' : ''}`}>
            {p.stock}
          </span>
        )}
      </Link>

      <div className="pc-body">
        <span className="pc-brand">{p.brand}</span>
        <h3>
          <Link to={`/product/${p.id}`}>{p.name}</Link>
        </h3>
        <p className="pc-price">
          <b>{money(p.price)}</b> <span>/ {p.unit}</span>
        </p>
        <p className="pc-meta">
          <span>{p.size}</span> &bull; <span>{p.load || p.makes || p.std}</span>
        </p>
        <button type="button" className="pc-add" onClick={handleAdd}>
          Add to RFQ <Icon name="cart" size={16} />
        </button>
      </div>
    </article>
  );
}
