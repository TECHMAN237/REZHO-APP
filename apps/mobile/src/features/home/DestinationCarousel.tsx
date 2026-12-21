import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Mountain } from 'lucide-react';
import { AutoSlider } from '@/components/ui';
import { TOURIST_DESTINATIONS } from '@/lib/experiences';

/** "Destination": Cameroonian tourist sites, designed as a sibling of "Expérience" with a slightly distinct bottom-card treatment. */
export function DestinationCarousel({ interval = 3500 }: { interval?: number }) {
  return (
    <AutoSlider
      items={TOURIST_DESTINATIONS}
      interval={interval}
      label="Destinations touristiques au Cameroun"
      dotLabel={(d) => `Afficher la destination ${d.name}`}
      renderSlide={(d, { active }) => (
        <Link
          to={`/accommodations?city=${encodeURIComponent(d.city)}`}
          aria-current={active ? 'true' : undefined}
          aria-label={`${d.name} à ${d.city} — découvrir cette destination`}
          draggable={false}
          className="relative block h-[164px] overflow-hidden rounded-[18px] bg-ink-100 shadow-card"
        >
          <img src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/35 to-black/10" />
          <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-900/80 px-2.5 py-0.5 text-[10px] font-bold text-lime-400 backdrop-blur-sm">
              <Mountain size={10} /> {d.tag}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-brand-900">
              <MapPin size={10} /> {d.city} · {d.region}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
            <p className="text-[16px] font-extrabold leading-tight">{d.name}</p>
            <div className="mt-1 flex items-end justify-between gap-2">
              <p className="clamp-2 flex-1 text-[11.5px] leading-snug text-white/85">{d.description}</p>
              <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 text-[11px] font-bold text-white ring-1 ring-white/25 backdrop-blur-sm">
                Explorer <ArrowRight size={11} />
              </span>
            </div>
          </div>
        </Link>
      )}
    />
  );
}
