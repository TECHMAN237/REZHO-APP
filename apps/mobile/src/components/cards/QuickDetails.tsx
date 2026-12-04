import type { ReactNode } from 'react';
import { BedDouble, Building2, CalendarDays, Clock, Fuel, MapPin, Maximize2, Settings2, ShieldCheck, Users, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import {
  ACCOMMODATIONS,
  ACCOMMODATION_TYPE_LABEL,
  AMENITY_LABEL,
  RESTAURANTS,
  VEHICLES,
  formatFCFA,
  type Accommodation,
  type AmenityKey,
  type Restaurant,
  type RoomOption,
  type Vehicle,
} from '@rezho/shared';
import { AMENITY_ICON } from '@/lib/amenities';
import { getRoomDetails } from '@/lib/rooms';

/* ---------- Small building blocks ---------- */

function Fact({ icon: Icon, label, value, wide }: { icon: LucideIcon; label: string; value: ReactNode; wide?: boolean }) {
  return (
    <div className={`flex items-start gap-2 rounded-[10px] bg-ink-50 px-2.5 py-2 ${wide ? 'col-span-2' : ''}`}>
      <Icon size={14} className="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
      <div className="min-w-0">
        <dt className="text-[10px] text-ink-500">{label}</dt>
        <dd className="text-[11.5px] font-semibold leading-snug text-ink-900">{value}</dd>
      </div>
    </div>
  );
}

function AmenityChips({ amenities, max }: { amenities: AmenityKey[]; max?: number }) {
  const shown = typeof max === 'number' ? amenities.slice(0, max) : amenities;
  const rest = amenities.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Équipements">
      {shown.map((a) => {
        const Icon = AMENITY_ICON[a];
        return (
          <li key={a} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1 text-[10.5px] font-semibold text-brand-800">
            <Icon size={12} aria-hidden="true" /> {AMENITY_LABEL[a]}
          </li>
        );
      })}
      {rest > 0 && <li className="inline-flex items-center rounded-full bg-ink-100 px-2 py-1 text-[10.5px] font-semibold text-ink-700">+{rest}</li>}
    </ul>
  );
}

function TextChips({ items, max }: { items: string[]; max: number }) {
  const rest = items.length - max;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Équipements">
      {items.slice(0, max).map((e) => (
        <li key={e} className="rounded-full bg-brand-50 px-2 py-1 text-[10.5px] font-semibold text-brand-800">
          {e}
        </li>
      ))}
      {rest > 0 && <li className="rounded-full bg-ink-100 px-2 py-1 text-[10.5px] font-semibold text-ink-700">+{rest}</li>}
    </ul>
  );
}

/** "Quartier Bastos, Yaoundé" — appends the city only when the address does not already contain it. */
function fullAddress(address: string, city: string): string {
  return address.toLowerCase().includes(city.toLowerCase()) ? address : `${address}, ${city}`;
}

/* ---------- Per-kind previews ---------- */

export function AccommodationQuickDetails({ item }: { item: Accommodation }) {
  const from = Math.min(...item.rooms.map((r) => r.pricePerNight));
  return (
    <div className="space-y-2.5">
      <p className="clamp-3 text-[12px] leading-relaxed text-ink-700">{item.description}</p>
      <AmenityChips amenities={item.amenities} max={4} />
      <dl className="grid grid-cols-2 gap-2">
        <Fact icon={BedDouble} label="Chambres" value={`${item.rooms.length} type${item.rooms.length > 1 ? 's' : ''} · dès ${formatFCFA(from)}`} />
        <Fact icon={Users} label="Capacité" value={`Jusqu’à ${item.capacity} pers.`} />
        <Fact icon={MapPin} label="Adresse" value={fullAddress(item.address, item.city)} wide />
      </dl>
    </div>
  );
}

export function RoomQuickDetails({ accommodation, room }: { accommodation: Accommodation; room: RoomOption }) {
  const info = getRoomDetails(accommodation, room);
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-3 gap-1.5">
        {info.images.slice(0, 3).map((src, i) => (
          <img key={src} src={src} alt={`${room.name} photo ${i + 1}`} className="h-14 w-full rounded-[10px] bg-ink-100 object-cover" loading="lazy" />
        ))}
      </div>
      <dl className="grid grid-cols-3 gap-1.5">
        <Fact icon={BedDouble} label="Lit" value={room.bed} />
        <Fact icon={Users} label="Capacité" value={`${room.capacity} pers.`} />
        <Fact icon={Maximize2} label="Surface" value={`${info.surface} m²`} />
      </dl>
      <AmenityChips amenities={room.amenities} max={4} />
    </div>
  );
}

export function RestaurantQuickDetails({ item }: { item: Restaurant }) {
  const dishes = item.menu.filter((d) => d.available).slice(0, 3);
  return (
    <div className="space-y-2.5">
      <p className="clamp-2 text-[12px] leading-relaxed text-ink-700">{item.description}</p>
      <dl className="grid grid-cols-2 gap-2">
        <Fact icon={Clock} label="Horaires" value={item.openingHours} />
        <Fact icon={UtensilsCrossed} label="Prix moyen" value={`${formatFCFA(item.avgPrice)} / pers.`} />
        <Fact icon={MapPin} label="Adresse" value={fullAddress(item.address, item.city)} wide />
      </dl>
      {dishes.length > 0 && (
        <div>
          <p className="mb-1.5 text-[11px] font-bold text-ink-900">Spécialités</p>
          <ul className="grid grid-cols-3 gap-1.5">
            {dishes.map((d) => (
              <li key={d.id} className="min-w-0">
                <img src={d.image} alt="" className="h-14 w-full rounded-[10px] bg-ink-100 object-cover" loading="lazy" />
                <p className="mt-1 truncate text-[10.5px] font-semibold text-ink-900">{d.name}</p>
                <p className="text-[10px] font-bold text-brand-700">{formatFCFA(d.price)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function VehicleQuickDetails({ item }: { item: Vehicle }) {
  return (
    <div className="space-y-2.5">
      <p className="clamp-2 text-[12px] leading-relaxed text-ink-700">{item.description}</p>
      <dl className="grid grid-cols-2 gap-2">
        <Fact icon={Settings2} label="Transmission" value={item.transmission} />
        <Fact icon={Fuel} label="Carburant" value={item.fuel} />
        <Fact icon={Users} label="Places" value={`${item.seats} places`} />
        <Fact icon={CalendarDays} label="Année" value={item.year} />
        <Fact icon={ShieldCheck} label="Caution" value={formatFCFA(item.deposit)} />
        <Fact icon={Building2} label="Agence" value={item.agency} />
      </dl>
      <TextChips items={item.equipment} max={4} />
    </div>
  );
}

/* ---------- Lookup by id (search results, favourites…) ---------- */

export type CatalogKind = 'accommodation' | 'restaurant' | 'vehicle';

export interface CatalogCardItem {
  id: string;
  kind: CatalogKind;
  to: string;
  name: string;
  image: string;
  city: string;
  rating: number;
  reviews: number;
  price: string;
  kindLabel: string;
  /** Short secondary info (type, cuisine, transmission…). */
  meta: string;
}

/** Normalised card data for any bookable item of the catalogue. */
export function catalogItem(id: string): CatalogCardItem | null {
  const a = ACCOMMODATIONS.find((x) => x.id === id);
  if (a)
    return {
      id: a.id,
      kind: 'accommodation',
      to: `/accommodations/${a.id}`,
      name: a.name,
      image: a.images[0]!,
      city: a.city,
      rating: a.rating,
      reviews: a.reviews,
      price: `${formatFCFA(a.pricePerNight)} / nuit`,
      kindLabel: 'Hébergement',
      meta: ACCOMMODATION_TYPE_LABEL[a.type],
    };
  const r = RESTAURANTS.find((x) => x.id === id);
  if (r)
    return {
      id: r.id,
      kind: 'restaurant',
      to: `/restaurants/${r.id}`,
      name: r.name,
      image: r.images[0]!,
      city: r.city,
      rating: r.rating,
      reviews: r.reviews,
      price: `env. ${formatFCFA(r.avgPrice)} / pers.`,
      kindLabel: 'Restaurant',
      meta: r.cuisine,
    };
  const v = VEHICLES.find((x) => x.id === id);
  if (v)
    return {
      id: v.id,
      kind: 'vehicle',
      to: `/vehicles/${v.id}`,
      name: v.name,
      image: v.images[0]!,
      city: v.city,
      rating: v.rating,
      reviews: v.reviews,
      price: `${formatFCFA(v.pricePerDay)} / jour`,
      kindLabel: 'Véhicule',
      meta: v.type,
    };
  return null;
}

/** Preview of any catalogue item, picked by id. */
export function ItemQuickDetails({ id }: { id: string }) {
  const a = ACCOMMODATIONS.find((x) => x.id === id);
  if (a) return <AccommodationQuickDetails item={a} />;
  const r = RESTAURANTS.find((x) => x.id === id);
  if (r) return <RestaurantQuickDetails item={r} />;
  const v = VEHICLES.find((x) => x.id === id);
  if (v) return <VehicleQuickDetails item={v} />;
  return null;
}
