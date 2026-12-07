import React, { useEffect, useRef, useState } from 'react';
import { WORK, SIZES } from '../work';
import { PHONE_CALL, PHONE_DISPLAY } from '../business';

const SECONDS_PER_SLIDE = 6;

export default function Home({ onChoose }) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState(SIZES[0]);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const slide = WORK[active];

  const go = (step) => setActive((n) => (n + step + WORK.length) % WORK.length);

  // Changes slide by itself, and waits while someone is using it
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || calm) return undefined;
    const timer = setTimeout(() => go(1), SECONDS_PER_SLIDE * 1000);
    return () => clearTimeout(timer);
  }, [active, paused]);

  // Where each picture sits: in the middle, waiting in the corner, or gone
  const place = (i) => {
    if (i === active) return 'is-current';
    if (i === (active + 1) % WORK.length) return 'is-next';
    return 'is-gone';
  };

  // Pause while the mouse is over the controls or the keyboard is on them
  const holdProps = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: (e) => e.target.matches(':focus-visible') && setPaused(true),
    onBlur: () => setPaused(false),
  };

  // Swiping on phones
  const swipeStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const swipeEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
  };

  return (
    <section id="home" className="slider" onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
      {WORK.map((item, i) => (
        <div
          key={item.product}
          className={`slider-colour ${i === active ? 'is-on' : ''}`}
          style={{ '--colour': item.colour }}
        />
      ))}

      <div className="container slider-layout">
        <div className="slider-copy" {...holdProps}>
          <div className="arrows">
            <button type="button" onClick={() => go(-1)} aria-label="Previous picture">‹</button>
            <button type="button" onClick={() => go(1)} aria-label="Next picture">›</button>
          </div>
          <div className="slide-words" key={active}>
            <h1>
              {slide.title[0]}
              <br />
              {slide.title[1]}
            </h1>
            <p>{slide.text}</p>
          </div>
          <div className="slider-actions">
            <button type="button" className="btn btn-white" onClick={() => onChoose(slide.product, size)}>
              Get this sticker ›
            </button>
            <a className="slider-call" href={`tel:${PHONE_CALL}`}>Call {PHONE_DISPLAY}</a>
          </div>
        </div>

        <div className="stage">
          <div className="cut-ring" aria-hidden="true" />
          {WORK.map((item, i) => (
            <button
              type="button"
              key={item.product}
              className={`product ${place(i)} ${item.cutout ? 'is-cutout' : ''}`}
              onClick={() => setActive(i)}
              tabIndex={place(i) === 'is-next' ? 0 : -1}
              aria-hidden={place(i) === 'is-gone'}
              aria-label={`Show ${item.product}`}
            >
              <img src={item.image} alt="" />
            </button>
          ))}
        </div>

        <div className="slider-side" {...holdProps}>
          <p className="slide-name" key={active}>
            {slide.product}
            {slide.sample && <span>Sample picture</span>}
          </p>
          <p>Choose your size (mm):</p>
          <div className="sizes">
            {SIZES.map((value) => (
              <button
                type="button"
                key={value}
                className={value === size ? 'is-picked' : ''}
                aria-pressed={value === size}
                onClick={() => setSize(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <p className="tagline" key={`tag-${active}`}>
          {slide.tagline[0]}
          <br />
          {slide.tagline[1]}
        </p>
      </div>
    </section>
  );
}
