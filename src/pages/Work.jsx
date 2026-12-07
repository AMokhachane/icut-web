import React from 'react';

// Sample pictures. Remove "(sample)" only for photos of his own work.
const PHOTOS = [
  {
    label: 'Water bottle stickers (sample)',
    src: 'https://res.cloudinary.com/drgxphf5l/image/upload/v1795773590/download_1_nunvk2.jpg',
  },
  {
    label: 'QR code stickers (sample)',
    src: 'https://res.cloudinary.com/drgxphf5l/image/upload/v1795773637/download_2_qt4yr3.jpg',
  },
  {
    label: 'Coffee mug stickers (sample)',
    src: 'https://res.cloudinary.com/drgxphf5l/image/upload/v1795773699/Custom_Stickers_Now_10_OFF__Perfect_for_marketing_packaging_or_gifting_now_at_a_lower_price__Order_today_StickerDeal_ji334j.jpg',
  },
];

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <h2>Our work</h2>
        <div className="grid">
          {PHOTOS.map((photo) => (
            <figure key={photo.label}>
              <img className="work-photo" src={photo.src} alt={photo.label} />
              <figcaption>{photo.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
