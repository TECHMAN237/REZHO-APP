import { Link } from 'react-router-dom';
import { IMG } from '@rezho/shared';

const TOP_CITIES = [
  { city: 'Douala', subtitle: 'Capitale économique', image: IMG.city1 },
  { city: 'Yaoundé', subtitle: 'Capitale politique', image: IMG.building1 },
  { city: 'Kribi', subtitle: 'Plages & chutes de la Lobé', image: IMG.beach1 },
  { city: 'Limbe', subtitle: 'Sable noir & jardin botanique', image: IMG.beach2 },
];

/** "Les villes les plus visitées": 2×2 grid of city cards. */
export function DestinationCarousel() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {TOP_CITIES.map((c) => (
        <Link
          key={c.city}
          to={`/accommodations?city=${encodeURIComponent(c.city)}`}
          aria-label={`${c.city} — ${c.subtitle}`}
          className="relative block h-[130px] overflow-hidden rounded-[10px] bg-ink-100 shadow-card"
        >
          <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-2.5 text-white">
            <p className="text-[15px] font-extrabold leading-tight">{c.city}</p>
            <p className="truncate text-[10.5px] text-white/90">{c.subtitle}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
