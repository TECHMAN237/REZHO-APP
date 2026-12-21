import { Link } from 'react-router-dom';
import { BedDouble, Car, ChevronRight, Compass, MapPin, Navigation, Star, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { ACCOMMODATIONS, RESTAURANTS, VEHICLES, type City } from '@rezho/shared';
import { CITY_EXPERIENCES } from '@/lib/experiences';

export type LocationKind = 'accommodation' | 'restaurant' | 'vehicle';

interface LocationMapProps {
  name: string;
  address: string;
  city: City | string;
  /** Distance from the city centre, in km. */
  distanceKm?: number;
  /** Icon shown inside the map pin. */
  icon?: LucideIcon;
  /** Category of the current item so the map displays nearby places from other categories. */
  currentKind?: LocationKind;
}

interface NearbyPlace {
  id: string;
  name: string;
  kindLabel: string;
  subtitle: string;
  rating: number;
  distanceLabel: string;
  to: string;
  icon: LucideIcon;
  pinColor: string;
  badgeClass: string;
  /** Position on the SVG map (%). */
  x: number;
  y: number;
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function getNearbyPlaces(city: string, currentKind: LocationKind | undefined, seed: number): NearbyPlace[] {
  const places: NearbyPlace[] = [];

  if (currentKind !== 'accommodation') {
    const acc = ACCOMMODATIONS.find((a) => a.city === city) ?? ACCOMMODATIONS[0];
    if (acc) {
      places.push({
        id: acc.id,
        name: acc.name,
        kindLabel: 'Logement',
        subtitle: acc.address,
        rating: acc.rating,
        distanceLabel: `${(0.4 + ((seed % 7) * 0.2)).toFixed(1).replace('.', ',')} km`,
        to: `/accommodations/${acc.id}`,
        icon: BedDouble,
        pinColor: 'bg-brand-600',
        badgeClass: 'bg-brand-50 text-brand-800',
        x: 20,
        y: 30,
      });
    }
  }

  if (currentKind !== 'restaurant') {
    const rest = RESTAURANTS.find((r) => r.city === city) ?? RESTAURANTS[0];
    if (rest) {
      places.push({
        id: rest.id,
        name: rest.name,
        kindLabel: 'Restaurant',
        subtitle: rest.cuisine,
        rating: rest.rating,
        distanceLabel: `${(0.3 + (((seed >> 2) % 6) * 0.2)).toFixed(1).replace('.', ',')} km`,
        to: `/restaurants/${rest.id}`,
        icon: UtensilsCrossed,
        pinColor: 'bg-[#EA580C]',
        badgeClass: 'bg-[#FFF7ED] text-[#C2410C]',
        x: 78,
        y: 28,
      });
    }
  }

  // Always include a nearby Experience (Day/Night hotspot) in the same city
  const exp = CITY_EXPERIENCES.find((e) => e.city === city) ?? CITY_EXPERIENCES[0];
  if (exp) {
    places.push({
      id: exp.id,
      name: exp.name,
      kindLabel: 'Expérience',
      subtitle: `${exp.category} · ${exp.period === 'night' ? 'Night' : 'Day'}`,
      rating: exp.rating,
      distanceLabel: `${(0.6 + (((seed >> 4) % 7) * 0.2)).toFixed(1).replace('.', ',')} km`,
      to: `/experiences?city=${encodeURIComponent(exp.city)}&period=${exp.period}`,
      icon: Compass,
      pinColor: 'bg-[#7C3AED]',
      badgeClass: 'bg-[#F5F3FF] text-[#6D28D9]',
      x: 22,
      y: 74,
    });
  }

  if (currentKind !== 'vehicle') {
    const veh = VEHICLES.find((v) => v.city === city) ?? VEHICLES[0];
    if (veh) {
      places.push({
        id: veh.id,
        name: veh.name,
        kindLabel: 'Véhicule',
        subtitle: `${veh.type} · ${veh.agency}`,
        rating: veh.rating,
        distanceLabel: `${(0.8 + (((seed >> 6) % 6) * 0.2)).toFixed(1).replace('.', ',')} km`,
        to: `/vehicles/${veh.id}`,
        icon: Car,
        pinColor: 'bg-[#2563EB]',
        badgeClass: 'bg-[#EFF6FF] text-[#1D4ED8]',
        x: 80,
        y: 72,
      });
    }
  }

  return places;
}

/**
 * Location block for a room, hotel, restaurant or vehicle: an illustrated street plan
 * with the place's pin + nearby places of other categories (restaurants, experiences,
 * vehicles, accommodations), its address, directions button, and a clickable "À proximité" list.
 */
export function LocationMap({ name, address, city, distanceKm, icon: Icon = MapPin, currentKind }: LocationMapProps) {
  const query = encodeURIComponent(`${name}, ${address}, ${city}, Cameroun`);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  const fullAddress = address.toLowerCase().includes(city.toLowerCase()) ? address : `${address}, ${city}`;

  // Small per-place variations so every plan does not look identical.
  const h = hash(name);
  const v1 = 70 + (h % 40);
  const v2 = 250 + ((h >> 3) % 50);
  const h1 = 38 + ((h >> 6) % 24);
  const h2 = 125 + ((h >> 9) % 25);
  const flip = (h >> 12) % 2 === 0;

  const nearby = getNearbyPlaces(city, currentKind, h);

  return (
    <div className="overflow-hidden rounded-[16px] bg-white shadow-card">
      <div className="relative block h-[190px] bg-[#E9F0EA]">
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${name} sur Google Maps`} className="absolute inset-0 block">
          <svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
            <rect width="360" height="190" fill="#E9F0EA" />
            {/* water */}
            <path d="M0 148 C 60 132, 110 166, 170 156 S 290 128, 360 144 L 360 190 L 0 190 Z" fill="#CFE3F1" />
            {/* parks */}
            <rect x="18" y="14" width="70" height="44" rx="10" fill="#CDE8D4" />
            <rect x="268" y="72" width="60" height="38" rx="10" fill="#CDE8D4" />
            <circle cx="38" cy="32" r="6" fill="#B4DBBE" />
            <circle cx="60" cy="42" r="7" fill="#B4DBBE" />
            <circle cx="292" cy="90" r="6" fill="#B4DBBE" />
            {/* blocks */}
            <g fill="#F6F9F7">
              <rect x="110" y="12" width="64" height="42" rx="6" />
              <rect x="190" y="12" width="48" height="42" rx="6" />
              <rect x="110" y="76" width="40" height="42" rx="6" />
              <rect x="196" y="76" width="44" height="42" rx="6" />
              <rect x="20" y="78" width="62" height="38" rx="6" />
              <rect x="300" y="16" width="46" height="38" rx="6" />
            </g>
            {/* streets */}
            <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
              <path d={`M${v1} 0 L${v1 + 12} 190`} strokeWidth="9" />
              <path d={`M${v2} 0 L${v2 - 10} 190`} strokeWidth="9" />
              <path d={`M0 ${h1 + 24} L360 ${h1 + 14}`} strokeWidth="9" />
              <path d={`M0 ${h2 - 6} L360 ${h2 + 4}`} strokeWidth="7" />
            </g>
            {/* main avenue */}
            <path d="M-10 176 C 90 120, 170 102, 370 36" stroke="#F4D77A" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M-10 176 C 90 120, 170 102, 370 36" stroke="#FBE9A9" strokeWidth="7" strokeLinecap="round" fill="none" />
          </svg>
        </a>

        {/* Nearby pins on the map */}
        {nearby.map((p) => {
          const PinIcon = p.icon;
          return (
            <Link
              key={p.id}
              to={p.to}
              aria-label={`${p.kindLabel} à proximité : ${p.name}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-full ${p.pinColor} text-white shadow-card ring-2 ring-white transition-transform group-hover:scale-110`}>
                <PinIcon size={13} />
              </span>
              <span className="mt-0.5 max-w-[92px] truncate rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-bold text-ink-900 shadow-sm">
                {p.kindLabel}
              </span>
            </Link>
          );
        })}

        {/* Main place pin */}
        <span className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-full flex flex-col items-center">
          <span className="mb-1 max-w-[175px] truncate rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-ink-900 shadow-card">{name}</span>
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-brand-600/30 motion-safe:animate-ping" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-white shadow-float ring-[3px] ring-white">
              <Icon size={16} />
            </span>
          </span>
          <span className="-mt-1 h-2.5 w-2.5 rotate-45 bg-brand-700" />
        </span>

        <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-semibold text-ink-500">
          Plan indicatif · {city}
        </span>
      </div>

      {/* Address row */}
      <div className="flex items-center gap-3 p-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
          <MapPin size={18} />
        </span>
        <div className="min-w-0 flex-1 text-[12px]">
          <p className="font-semibold text-ink-900">{fullAddress}</p>
          <p className="text-ink-500">Cameroun{typeof distanceKm === 'number' ? ` · ${distanceKm.toFixed(1).replace('.', ',')} km du centre` : ''}</p>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand-700 px-3.5 text-[12px] font-bold text-white transition-colors hover:bg-brand-800"
        >
          <Navigation size={14} /> Itinéraire
        </a>
      </div>

      {/* Nearby other services in the same city */}
      {nearby.length > 0 && (
        <div className="border-t border-ink-100 px-3 pb-3 pt-2.5">
          <p className="mb-2 text-[11.5px] font-bold text-ink-900">À proximité à {city}</p>
          <ul className="space-y-1.5">
            {nearby.map((p) => {
              const ItemIcon = p.icon;
              return (
                <li key={p.id}>
                  <Link
                    to={p.to}
                    className="flex items-center gap-2.5 rounded-[12px] bg-ink-50 px-2.5 py-2 transition-colors hover:bg-ink-100"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${p.pinColor} text-white`}>
                      <ItemIcon size={14} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-[12px] font-bold text-ink-900">{p.name}</p>
                        <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-bold ${p.badgeClass}`}>
                          {p.kindLabel}
                        </span>
                      </div>
                      <p className="flex items-center gap-1.5 truncate text-[10.5px] text-ink-500">
                        <span>{p.subtitle}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5 font-semibold text-ink-700">
                          <Star size={10} className="fill-star text-star" /> {p.rating.toFixed(1)}
                        </span>
                        <span>·</span>
                        <span>{p.distanceLabel}</span>
                      </p>
                    </div>
                    <ChevronRight size={15} className="shrink-0 text-ink-400" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
