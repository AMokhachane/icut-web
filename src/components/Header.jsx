import React, { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  // See-through on the slider, solid once you scroll down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'is-solid' : ''}`}>
      <div className="container header-inner">
        <a className="logo" href="#home">i Cut</a>
        <nav>
          <a className="nav-main" href="#home">Our work</a>
          <a href="#services">What we make</a>
          <a href="#quote">Get a quote</a>
        </nav>
      </div>
    </header>
  );
}
