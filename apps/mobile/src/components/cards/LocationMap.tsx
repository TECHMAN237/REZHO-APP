import { MapPin, Navigation, type LucideIcon } from 'lucide-react';

interface LocationMapProps {
  name: string;
  address: string;
  city: string;
  /** Distance from the city centre, in km. */
  distanceKm?: number;
  /** Icon shown inside the map pin. */
  icon?: LucideIcon;
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/**
 * Location block for a hotel or restaurant: an illustrated street plan with the place's pin
 * (no map provider yet — the layout varies per place but is indicative), its address, and
 * buttons that open the real location / directions in Google Maps.
 */
export function LocationMap({ name, address, city, distanceKm, icon: Icon = MapPin }: LocationMapProps) {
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

  return (
    <div className="overflow-hidden rounded-[16px] bg-white shadow-card">
      <a href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${name} sur Google Maps`} className="relative block h-[170px] bg-[#E9F0EA]">
        <svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
          <rect width="360" height="170" fill="#E9F0EA" />
          {/* water */}
          <path d="M0 132 C 60 118, 110 150, 170 140 S 290 112, 360 128 L 360 170 L 0 170 Z" fill="#CFE3F1" />
          {/* parks */}
          <rect x="18" y="12" width="70" height="44" rx="10" fill="#CDE8D4" />
          <rect x="268" y="66" width="60" height="38" rx="10" fill="#CDE8D4" />
          <circle cx="38" cy="30" r="6" fill="#B4DBBE" />
          <circle cx="60" cy="40" r="7" fill="#B4DBBE" />
          <circle cx="292" cy="84" r="6" fill="#B4DBBE" />
          {/* blocks */}
          <g fill="#F6F9F7">
            <rect x="110" y="10" width="64" height="40" rx="6" />
            <rect x="190" y="10" width="48" height="40" rx="6" />
            <rect x="110" y="70" width="40" height="40" rx="6" />
            <rect x="196" y="70" width="44" height="40" rx="6" />
            <rect x="20" y="72" width="62" height="36" rx="6" />
            <rect x="300" y="14" width="46" height="36" rx="6" />
          </g>
          {/* streets */}
          <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
            <path d={`M${v1} 0 L${v1 + 12} 170`} strokeWidth="9" />
            <path d={`M${v2} 0 L${v2 - 10} 170`} strokeWidth="9" />
            <path d={`M0 ${h1 + 22} L360 ${h1 + 12}`} strokeWidth="9" />
            <path d={`M0 ${h2 - 10} L360 ${h2}`} strokeWidth="7" />
          </g>
          {/* main avenue */}
          <path d="M-10 160 C 90 110, 170 92, 370 30" stroke="#F4D77A" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d="M-10 160 C 90 110, 170 92, 370 30" stroke="#FBE9A9" strokeWidth="7" strokeLinecap="round" fill="none" />
        </svg>

        {/* pin */}
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center">
          <span className="mb-1 max-w-[180px] truncate rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-ink-900 shadow-card">{name}</span>
          <span className="relative flex h-10 w-10 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-brand-600/30 motion-safe:animate-ping" />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white shadow-float ring-[3px] ring-white">
              <Icon size={18} />
            </span>
          </span>
          <span className="-mt-1 h-2.5 w-2.5 rotate-45 bg-brand-700" />
        </span>

        <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-semibold text-ink-500">Plan indicatif · {city}</span>
      </a>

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
    </div>
  );
}
