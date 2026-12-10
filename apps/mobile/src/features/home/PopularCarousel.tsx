import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { AutoSlider, FavoriteButton } from '@/components/ui';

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

/** Popular offers: one framed image at a time, a dot per offer, auto-advance every 3 s. */
export function PopularCarousel({ items, favorites, onToggleFavorite, interval = 3000 }: Props) {
  return (
    <AutoSlider
      items={items}
      interval={interval}
      label="Offres populaires"
      dotLabel={(p, i) => `Afficher l’offre ${i + 1} : ${p.name}`}
      renderSlide={(p, { index, active }) => (
        <div className="relative h-[210px] overflow-hidden rounded-[20px] bg-ink-100 shadow-card">
          <Link to={p.to} className="absolute inset-0 block" aria-current={active ? 'true' : undefined} draggable={false}>
            <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover" loading={index === 0 ? 'eager' : 'lazy'} draggable={false} />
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
      )}
    />
  );
}
