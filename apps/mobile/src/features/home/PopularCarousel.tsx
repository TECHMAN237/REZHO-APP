import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { FavoriteButton } from '@/components/ui';

export interface PopularItem {
  id: string;
  to: string;
  name: string;
  image: string;
  city: string;
  rating: number;
  reviews: number;
  price: string;
  kindLabel: string;
}

interface Props {
  items: PopularItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  /** Auto-advance interval in ms (default 3 s). */
  interval?: number;
}

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * One framed image at a time with a dot per offer underneath (the active dot marks the
 * image on screen). Advances every `interval` ms and loops; the user can also swipe to
 * see what comes next. Auto-advance pauses while the carousel is touched or hovered and
 * is disabled when reduced motion is preferred.
 */
export function PopularCarousel({ items, favorites, onToggleFavorite, interval = 3000 }: Props) {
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

  // Restarted on every slide change, so the next image always comes `interval` ms after the current one settles.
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
      aria-label="Offres populaires"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      {/* Each slide spans the full screen width with its own 16px gutter, so a swipe shows the next image sliding in. */}
      <div
        ref={trackRef}
        className="-mx-4 flex snap-x snap-mandatory overflow-x-auto no-scrollbar"
        onScroll={(e) => {
          const el = e.currentTarget;
          const i = Math.round(el.scrollLeft / el.clientWidth);
          if (i !== index) setIndex(Math.min(Math.max(i, 0), n - 1));
        }}
      >
        {items.map((p, i) => {
          const active = i === index;
          return (
            <div key={p.id} className="w-full shrink-0 snap-center snap-always px-4" role="group" aria-roledescription="diapositive" aria-label={`${i + 1} sur ${n}`}>
              <div className="relative h-[210px] overflow-hidden rounded-[20px] bg-ink-100 shadow-card">
                <Link to={p.to} className="absolute inset-0 block" aria-current={active ? 'true' : undefined} draggable={false}>
                  <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} draggable={false} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-brand-800">{p.kindLabel}</span>
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <p className="truncate text-[16px] font-extrabold leading-tight">{p.name}</p>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-white/85">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} /> {p.city}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star size={11} className="fill-star text-star" /> {p.rating.toFixed(1)} ({p.reviews})
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[13px] font-extrabold text-lime-400">{p.price}</span>
                      <span className="rounded-full bg-lime-500 px-3 py-1 text-[11px] font-bold text-brand-900">Réserver</span>
                    </div>
                  </div>
                </Link>
                <FavoriteButton active={favorites.includes(p.id)} onToggle={() => onToggleFavorite(p.id)} className="absolute right-3 top-3" />
              </div>
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="mt-2.5 flex items-center justify-center gap-0.5">
          {items.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Afficher l’offre ${i + 1} : ${p.name}`}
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
