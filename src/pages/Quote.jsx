import React, { useEffect, useState } from 'react';
import SheetPreview, { bestLayout } from '../components/SheetPreview';
import { PRODUCTS, WHATSAPP_NUMBER } from '../business';
import { WORK } from '../work';

// Every product from business.js and from the slider, listed once
const OPTIONS = [...new Set([...PRODUCTS, ...WORK.map((item) => ({ name: item.product }))].map((p) => p.name))];

export default function Quote({ choice }) {
  // What the customer has filled in
  const [form, setForm] = useState({
    product: PRODUCTS[0].name,
    shape: 'Rectangle',
    width: '90',
    height: '50',
    quantity: '100',
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Fills in the form when someone picks a sticker on the slider (as a circle)
  useEffect(() => {
    if (!choice) return;
    setForm((old) => ({ ...old, product: choice.product, shape: 'Circle', width: String(choice.size) }));
  }, [choice]);

  const isCircle = form.shape === 'Circle';
  const width = Number(form.width);
  const height = isCircle ? width : Number(form.height);
  const quantity = Number(form.quantity);
  const layout = bestLayout(width, height);
  const isValid = width >= 10 && height >= 10 && quantity >= 1 && layout.total > 0;

  // Opens WhatsApp with the message already typed
  const sendQuote = (e) => {
    e.preventDefault();
    if (!isValid) return;
    const size = isCircle ? `${width} mm diameter` : `${width} x ${height} mm`;
    const message = `Hi i Cut, I'd like a quote: ${quantity} x ${form.product}, ${form.shape}, ${size}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="quote" className="section light quote">
      <div className="container">
        <h2>Build your quote</h2>
        <div className="quote-layout">
          <form className="quote-form" onSubmit={sendQuote}>
            <label>
              What do you need?
              <select name="product" value={form.product} onChange={update}>
                {OPTIONS.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>

            <label>
              Shape
              <select name="shape" value={form.shape} onChange={update}>
                <option>Rectangle</option>
                <option>Circle</option>
              </select>
            </label>

            <div className="size-fields">
              <label>
                {isCircle ? 'Diameter (mm)' : 'Width (mm)'}
                <input type="number" name="width" min="10" value={form.width} onChange={update} />
              </label>
              {!isCircle && (
                <label>
                  Height (mm)
                  <input type="number" name="height" min="10" value={form.height} onChange={update} />
                </label>
              )}
            </div>

            <label>
              Quantity
              <input type="number" name="quantity" min="1" value={form.quantity} onChange={update} />
            </label>

            <button className="btn" type="submit" disabled={!isValid}>Send on WhatsApp</button>
            <p>Attach your artwork in the WhatsApp chat.</p>
          </form>

          <SheetPreview layout={layout} quantity={quantity} isCircle={isCircle} isValid={isValid} />
        </div>
      </div>
    </section>
  );
}
