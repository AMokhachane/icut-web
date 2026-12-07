import { useEffect } from 'react';

// Things that fade and slide in as you scroll to them
const REVEAL = '.section h2, .card, .quote-form, .sheet-stage, .work-item';

export default function Effects() {
  useEffect(() => {
    const items = document.querySelectorAll(REVEAL);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => {
      // Items side by side appear one after the other
      const position = Array.from(item.parentElement.children).indexOf(item);
      item.style.transitionDelay = `${position * 0.1}s`;
      item.classList.add('reveal');
      observer.observe(item);
    });

    // Red bar at the top that fills as you scroll
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
