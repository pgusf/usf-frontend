// src/components/Carousel.jsx
import React, { useRef } from 'react';
import Icon from './Icon';

export default function Carousel({ label = 'Carousel', children }) {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    if (!trackRef.current) return;
    const offset = direction === 'left' ? -320 : 320;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="car" aria-label={label}>
      <button
        type="button"
        className="car-btn"
        style={{ left: '-12px' }}
        onClick={() => scroll('left')}
        aria-label="Scroll left"
      >
        <Icon name="left" size={20} />
      </button>

      <div className="car-track" ref={trackRef}>
        {children}
      </div>

      <button
        type="button"
        className="car-btn"
        style={{ right: '-12px' }}
        onClick={() => scroll('right')}
        aria-label="Scroll right"
      >
        <Icon name="right" size={20} />
      </button>
    </div>
  );
}
