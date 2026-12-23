import { Link } from 'react-router-dom';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { IMG } from '@rezho/shared';
import { AutoSlider } from '@/components/ui';

export interface CityEvent {
  id: string;
  city: 'Douala' | 'Yaoundé' | 'Kribi';
  title: string;
  text: string;
  image: string;
}

/** Major events & city vibes highlighted in the "Expérience" block (one per city). */
export const CITY_EVENTS: CityEvent[] = [
  { id: 'ev_douala', city: 'Douala', title: 'Ngondo & Vie urbaine', text: 'La grande fête Sawa sur le Wouri, clubs de Bonapriso et musées.', image: IMG.eventDance },
  { id: 'ev_yaounde', city: 'Yaoundé', title: 'Festi Bikutsi & Sorties', text: 'Concerts, nuits animées à Bastos, cinémas et culture.', image: IMG.eventConcert },
  { id: 'ev_kribi', city: 'Kribi', title: 'Fête de la mer', text: 'Régates de pirogues, plages animées et soirées en bord d’océan.', image: IMG.beach2 },
];

/** "Expérience": framed slides with a button leading to the Day & Night city hotspots page. */
export function DiscoverCarousel({ interval = 3000 }: { interval?: number }) {
  return (
    <AutoSlider
      items={CITY_EVENTS}
      interval={interval}
      label="Expériences et coins forts"
      dotLabel={(e) => `Afficher l’expérience de ${e.city}`}
      renderSlide={(e, { active }) => (
        <div
          aria-current={active ? 'true' : undefined}
          className="relative block h-[210px] overflow-hidden rounded-[10px] bg-ink-100 shadow-card"
        >
          <img src={e.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
          <div className="absolute inset-y-0 left-0 flex w-[82%] flex-col justify-center p-3.5 text-white">
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
              <MapPin size={10} /> {e.city}
            </span>
            <p className="mt-1.5 text-[17px] font-extrabold leading-tight">{e.title}</p>
            <p className="mt-0.5 clamp-2 text-[11.5px] leading-snug text-white/85">{e.text}</p>
            <Link
              to={`/experiences?city=${encodeURIComponent(e.city)}`}
              draggable={false}
              className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-lime-500 px-3 py-1 text-[11px] font-extrabold text-brand-950 shadow-sm transition-colors hover:bg-lime-400"
            >
              <Compass size={12} /> Coins forts Day & Night <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      )}
    />
  );
}
