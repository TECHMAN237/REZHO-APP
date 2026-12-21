import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, MapPin, Search, SearchX, X } from 'lucide-react';
import { ACCOMMODATIONS, CITIES, RESTAURANTS, VEHICLES, formatFCFA, matches, type City } from '@rezho/shared';
import { Chip, EmptyState, FavoriteButton, ListingCard, Rating } from '@/components/ui';
import { Screen } from '@/components/layout/Screen';
import { useAppStore } from '@/store/useAppStore';

type Kind = 'all' | 'accommodation' | 'restaurant' | 'vehicle';
const KINDS: Kind[] = ['all', 'accommodation', 'restaurant', 'vehicle'];

export function SearchScreen() {
  const [params, setParams] = useSearchParams();
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const initialKind = params.get('kind') as Kind | null;
  const initialCity = params.get('city') as City | null;
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<Kind>(initialKind && KINDS.includes(initialKind) ? initialKind : 'all');
  const [city, setCityState] = useState<City | 'all'>(initialCity && CITIES.includes(initialCity) ? initialCity : 'all');

  const setCity = (value: City | 'all') => {
    setCityState(value);
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete('city');
    else next.set('city', value);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const acc = ACCOMMODATIONS.filter(
      (a) => (city === 'all' || a.city === city) && matches(`${a.name} ${a.city} ${a.address} ${a.type}`, q),
    ).map((a) => ({
      id: a.id,
      kind: 'accommodation' as const,
      to: `/accommodations/${a.id}`,
      name: a.name,
      images: a.images,
      city: a.city,
      rating: a.rating,
      reviews: a.reviews,
      price: `${formatFCFA(a.pricePerNight)} / nuit`,
      label: 'Logement',
      description: a.description,
    }));
    const rest = RESTAURANTS.filter(
      (r) =>
        (city === 'all' || r.city === city) &&
        matches(`${r.name} ${r.city} ${r.cuisine} ${r.menu.map((d) => d.name).join(' ')}`, q),
    ).map((r) => ({
      id: r.id,
      kind: 'restaurant' as const,
      to: `/restaurants/${r.id}`,
      name: r.name,
      images: r.images,
      city: r.city,
      rating: r.rating,
      reviews: r.reviews,
      price: `env. ${formatFCFA(r.avgPrice)} / pers.`,
      label: 'Restaurant',
      description: r.description,
    }));
    const veh = VEHICLES.filter(
      (v) => (city === 'all' || v.city === city) && matches(`${v.name} ${v.brand} ${v.model} ${v.type} ${v.city}`, q),
    ).map((v) => ({
      id: v.id,
      kind: 'vehicle' as const,
      to: `/vehicles/${v.id}`,
      name: v.name,
      images: v.images,
      city: v.city,
      rating: v.rating,
      reviews: v.reviews,
      price: `${formatFCFA(v.pricePerDay)} / jour`,
      label: 'Véhicule',
      description: v.description,
    }));
    const all = [...acc, ...rest, ...veh];
    return kind === 'all' ? all : all.filter((r) => r.kind === kind);
  }, [q, kind, city]);

  return (
    <Screen
      topBar={{
        back: '/home',
        title: (
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un hébergement, restaurant…"
              aria-label="Rechercher"
              className="h-10 w-full rounded-full bg-white border border-ink-200 pl-9 pr-9 text-[13px] focus:outline-none focus:border-brand-600"
            />
            {q && (
              <button type="button" aria-label="Effacer" onClick={() => setQ('')} className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-ink-100 flex items-center justify-center">
                <X size={12} />
              </button>
            )}
          </div>
        ),
      }}
    >
      {/* City dropdown filter */}
      <div className="mb-3">
        <label className="relative block">
          <MapPin size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-700" />
          <select
            aria-label="Filtrer la recherche par ville"
            value={city}
            onChange={(e) => setCity(e.target.value as City | 'all')}
            className="h-10 w-full appearance-none rounded-full border border-ink-200 bg-white pl-9 pr-9 text-[13px] font-semibold text-ink-900 focus:border-brand-600 focus:outline-none"
          >
            <option value="all">Toutes les villes</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-500" />
        </label>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-3">
        {(
          [
            ['all', 'Tous'],
            ['accommodation', 'Logement'],
            ['restaurant', 'Restaurants'],
            ['vehicle', 'Véhicules'],
          ] as [Kind, string][]
        ).map(([k, label]) => (
          <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
            {label}
          </Chip>
        ))}
      </div>
      <p className="text-[12px] text-ink-500 mb-2">
        {results.length} résultat{results.length > 1 ? 's' : ''}
        {city !== 'all' ? ` à ${city}` : ''}
      </p>
      {results.length === 0 ? (
        <EmptyState icon={<SearchX size={28} />} title="Aucun résultat" text="Essayez un autre mot-clé ou une autre ville." />
      ) : (
        <ul className="space-y-4 pb-10">
          {results.map((r) => (
            <li key={r.id}>
              <ListingCard
                title={r.name}
                images={r.images}
                moreTo={r.to}
                topLeft={
                  <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-brand-800 shadow-sm">
                    {r.label}
                  </span>
                }
                topRight={<FavoriteButton active={favorites.includes(r.id)} onToggle={() => toggleFavorite(r.id)} />}
                footerLeft={<p className="text-[13.5px] font-bold text-brand-700">{r.price}</p>}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-bold text-ink-900 truncate">{r.name}</p>
                  <Rating value={r.rating} count={r.reviews} />
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-ink-500">
                  <MapPin size={12} /> {r.city}
                </p>
                <p className="mt-2 clamp-2 text-[12px] leading-relaxed text-ink-700">{r.description}</p>
              </ListingCard>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  );
}
