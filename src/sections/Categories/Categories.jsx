import React from 'react';
import Link from '../../components/AppLink';
import Icon from '../../components/Icon';
import ProductArt from '../../components/ProductArt';
import { categories, products } from '../../data/products';

export default function Categories() {
  return (
    <section className="hx-sec hx-sec--paper" aria-labelledby="cat-t">
      <div className="hx-wrap">
        <div className="cat-head">
          <div className="hx-head">
            <h2 id="cat-t" className="hx-h2">United States Foundries Catalog by Category.</h2>
            <p className="hx-sub">
              Select a category to explore USF heavy-gauge steel formworks, DOT-approved municipal castings, and PE-stamped precast structures.
            </p>
          </div>
          <Link className="hx-btn hx-btn--ghost" to="/category/all">
            View all {products.length} USF products
          </Link>
        </div>
        <div className="cat-grid">
          {categories.map((c) => {
            const n = products.filter((p) => p.cat === c.slug).length;
            return (
              <Link key={c.slug} to={`/category/${c.slug}`} className="cat-card">
                <div className="cat-art">
                  {c.img ? (
                    <img
                      src={c.img}
                      alt={c.name}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <ProductArt type={c.art} label={c.name} />
                  )}
                </div>
                <div className="cat-body">
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <span>
                    {n} products <Icon name="arrow" size={16} />
                  </span>
                </div>
              </Link>
            );
          })}
          <Link to="/category/all" className="cat-card cat-all">
            <div className="cat-art">
              <img
                src="/molds/c1.png"
                alt="All USF Products"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div className="cat-body">
              <h3>Shop all USF products</h3>
              <p>Every mold form, foundry casting, and plant tooling system in one certified catalog.</p>
              <span>
                View all {products.length} products <Icon name="arrow" size={16} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
