import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { IMG } from '@rezho/shared';
import { AutoSlider } from '@/components/ui';

export interface CityEvent {
  id: string;
  city: 'Douala' | 'Yaoundé' | 'Kribi';
  title: string;
  text: string;
  image: string;
}

/** Major events highlighted in the "Découvrir" block (one per city). */
export const CITY_EVENTS: CityEvent[] = [
  { id: 'ev_douala', city: 'Douala', title: 'Ngondo', text: 'La grande fête traditionnelle Sawa sur les rives du Wouri.', image: IMG.eventDance },
  { id: 'ev_yaounde', city: 'Yaoundé', title: 'Festi Bikutsi', text: 'Concerts, danses et saveurs au rythme du bikutsi.', image: IMG.eventConcert },
  { id: 'ev_kribi', city: 'Kribi', title: 'Fête de la mer', text: 'Régates de pirogues, plages animées et fruits de mer.', image: IMG.beach2 },
];

/** "Découvrir": smaller framed slides, one city event at a time, auto-advancing like the popular offers. */
export function DiscoverCarousel({ interval = 3000 }: { interval?: number }) {
  return (
    <AutoSlider
      items={CITY_EVENTS}
      interval={interval}
      label="Découvrir les événements"
      dotLabel={(e) => `Afficher l’événement de ${e.city}`}
      renderSlide={(e, { active }) => (
        <Link
          to={`/accommodations?city=${encodeURIComponent(e.city)}`}
          aria-current={active ? 'true' : undefined}
          aria-label={`${e.title} à ${e.city} — trouver un logement sur place`}
          draggable={false}
          className="relative block h-[150px] overflow-hidden rounded-[18px] bg-ink-100 shadow-card"
        >
          <img src={e.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/5" />
          <div className="absolute inset-y-0 left-0 flex w-[78%] flex-col justify-center p-3.5 text-white">
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
              <MapPin size={10} /> {e.city}
            </span>
            <p className="mt-1.5 text-[17px] font-extrabold leading-tight">{e.title}</p>
            <p className="mt-0.5 clamp-2 text-[11.5px] leading-snug text-white/85">{e.text}</p>
            <span className="mt-2 inline-flex w-fit items-center gap-1 text-[11px] font-bold text-lime-400">
              <CalendarDays size={12} /> Trouver un logement <ArrowRight size={12} />
            </span>
          </div>
        </Link>
      )}
    />
  );
}
