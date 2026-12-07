import React from 'react';
import { PRODUCTS } from '../business';

export default function Services() {
  return (
    <section id="services" className="section light">
      <div className="container">
        <h2>What we make</h2>
        <div className="grid">
          {PRODUCTS.map((product) => (
            <div className="card" key={product.name}>
              <h3>{product.name}</h3>
              <p>{product.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
