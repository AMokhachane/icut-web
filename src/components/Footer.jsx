import React from 'react';
import { PHONE_DISPLAY } from '../business';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="logo">i Cut</div>
        Vinyl decals &amp; stickers
        <br />
        {PHONE_DISPLAY}
      </div>
    </footer>
  );
}
