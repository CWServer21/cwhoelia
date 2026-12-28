'use client';

import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Icon } from '@/components/icon';

const INTERVAL = 5000;

/** Slides are rendered on the server and passed in; this only switches them. */
export function Carousel({
  slides,
  autoplay = true,
}: {
  slides: { label: string; className: string; content: ReactNode }[];
  autoplay?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoplay);
  const [hovered, setHovered] = useState(false);
  const count = slides.length;

  const go = useCallback(
    (next: number) => setIndex((next + count) % count),
    [count]
  );

  useEffect(() => {
    if (!playing || hovered || count < 2) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, hovered, count, go, index]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') go(index + 1);
    if (event.key === 'ArrowLeft') go(index - 1);
  }

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="CWHotelia products"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onKeyDown={onKeyDown}
    >
      <div className="slides">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`slide ${slide.className} ${i === index ? 'on' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={slide.label}
            aria-hidden={i !== index}
          >
            {slide.content}
          </div>
        ))}
      </div>
      <div className="sctl">
        <button
          type="button"
          className="sbtn prev"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
        >
          <Icon name="chevron-down" weight={2} />
        </button>
        <div className="dots">
          {slides.map((slide, i) => (
            <button
              key={i}
              type="button"
              className={`dot ${i === index ? 'on' : ''}`}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="sbtn next"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
        >
          <Icon name="chevron-down" weight={2} />
        </button>
        {autoplay && (
          <button
            type="button"
            className="sbtn"
            aria-label={playing ? 'Pause slides' : 'Play slides'}
            onClick={() => setPlaying(!playing)}
          >
            <Icon name={playing ? 'pause' : 'play'} weight={2} />
          </button>
        )}
      </div>
    </div>
  );
}
