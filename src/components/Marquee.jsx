import React from 'react';
import { PRODUCTS } from '../business';

// The moving red strip. It uses the product names from business.js
export default function Marquee() {
  const words = [...PRODUCTS, ...PRODUCTS];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {words.map((product, i) => (
              <span key={i}>{product.name} ✦</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
