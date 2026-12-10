import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface AutoSliderProps<T extends { id: string }> {
  items: T[];
  /** Content of one slide (the slide wrapper already provides the 16px side gutter). */
  renderSlide: (item: T, ctx: { index: number; active: boolean }) => ReactNode;
  /** Accessible name of the carousel. */
  label: string;
  /** Accessible name of the dot that jumps to `item`. */
  dotLabel: (item: T, index: number) => string;
  /** Auto-advance interval in ms (default 3 s). */
  interval?: number;
}

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * One full-width slide at a time with a dot per slide underneath (the active dot marks the
 * slide on screen). Advances every `interval` ms and loops; the user can swipe to see what
 * comes next or tap a dot. Auto-advance pauses while touched or hovered and is disabled
 * when reduced motion is preferred. Must sit inside a 16px (px-4) gutter.
 */
export function AutoSlider<T extends { id: string }>({ items, renderSlide, label, dotLabel, interval = 3000 }: AutoSliderProps<T>) {
  const n = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (i: number) => {
      const el = trackRef.current;
      if (!el || n === 0) return;
      const target = ((i % n) + n) % n;
      el.scrollTo({ left: target * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [n],
  );

  // Restarted on every slide change, so the next slide always comes `interval` ms after the current one settles.
  useEffect(() => {
    if (n < 2 || paused || prefersReducedMotion()) return;
    const id = window.setTimeout(() => goTo(index + 1), interval);
    return () => window.clearTimeout(id);
  }, [index, paused, n, interval, goTo]);

  if (n === 0) return null;

  return (
    <div
      className="select-none"
      role="region"
      aria-roledescription="carrousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      {/* Each slide spans the full screen width with its own 16px gutter, so a swipe shows the next slide sliding in. */}
      <div
        ref={trackRef}
        className="-mx-4 flex snap-x snap-mandatory overflow-x-auto no-scrollbar"
        onScroll={(e) => {
          const el = e.currentTarget;
          const i = Math.min(Math.max(Math.round(el.scrollLeft / el.clientWidth), 0), n - 1);
          if (i !== index) setIndex(i);
        }}
      >
        {items.map((item, i) => (
          <div key={item.id} className="w-full shrink-0 snap-center snap-always px-4" role="group" aria-roledescription="diapositive" aria-label={`${i + 1} sur ${n}`}>
            {renderSlide(item, { index: i, active: i === index })}
          </div>
        ))}
      </div>

      {n > 1 && (
        <div className="mt-2.5 flex items-center justify-center gap-0.5">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={dotLabel(item, i)}
              aria-current={i === index ? 'true' : undefined}
              className="flex h-6 items-center justify-center px-1"
            >
              <span className={`block h-2 rounded-full transition-all duration-500 ${i === index ? 'w-6 bg-brand-700' : 'w-2 bg-ink-200'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
