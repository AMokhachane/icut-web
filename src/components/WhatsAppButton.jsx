import React from 'react';
import { WHATSAPP_NUMBER } from '../business';

export default function WhatsAppButton() {
  return (
    <a className="btn whatsapp-float" href={`https://wa.me/${WHATSAPP_NUMBER}`}>
      WhatsApp us
    </a>
  );
}
