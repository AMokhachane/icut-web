import React, { useState } from 'react';
import Effects from './components/Effects';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Services from './pages/Services';
import Quote from './pages/Quote';

export default function App() {
  // What the visitor picked on the slider, passed on to the quote form
  const [choice, setChoice] = useState(null);

  const choose = (product, size) => {
    setChoice({ product, size });
    document.getElementById('quote').scrollIntoView();
  };

  return (
    <>
      <div className="concept-banner">
        Design concept for discussion. Not the official i Cut website.
      </div>
      <Effects />
      <Header />
      <main>
        <Home onChoose={choose} />
        <Services />
        <Quote choice={choice} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
