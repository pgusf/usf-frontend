// src/components/ProductArt.jsx
import React from 'react';

const ART_TO_IMAGE = {
  manhole: '/molds/c6.png',
  culvert: '/molds/c11.png',
  vault: '/molds/c1.png',
  galley: '/molds/t1.png',
  tee: '/molds/t4.png',
  hollow: '/molds/t5.png',
  mold: '/molds/c2.png',
  silo: '/molds/c8.png',
  mixer: '/molds/c1.png',
  crane: '/molds/c3.png'
};

export default function ProductArt({ type, view = 'iso', label = '' }) {
  const imgSrc = ART_TO_IMAGE[type] || '/molds/c1.png';

  return (
    <div
      className="product-art-wrap position-relative w-100 h-100 overflow-hidden"
      style={{ minHeight: '100px', backgroundColor: '#0F172A' }}
    >
      <img
        src={imgSrc}
        alt={label || `${type} ${view}`}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }}
      />
      <div
        className="position-absolute bottom-0 start-0 px-2 py-1"
        style={{
          backgroundColor: 'rgba(0, 26, 71, 0.88)',
          color: '#FFFFFF',
          fontSize: '9.5px',
          fontWeight: '800',
          letterSpacing: '0.06em',
          fontFamily: 'monospace',
          borderTop: '2px solid #BA0C2F'
        }}
      >
        USF &bull; {label || type?.toUpperCase()}
      </div>
    </div>
  );
}
