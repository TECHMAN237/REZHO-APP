import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BedDouble, Bell, Car, ChevronDown, Heart, MapPin, Search, Sparkles, Star, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { ACCOMMODATIONS, CITIES, IMG, RESTAURANTS, VEHICLES, type City } from '@rezho/shared';
import { Avatar, SectionHeader } from '@/components/ui';
import { LogoInline } from '@/components/Logo';
import { BottomNav } from '@/components/layout/BottomNav';
import { AssistantFab } from '@/components/layout/AssistantFab';
import { catalogItem, type CatalogCardItem, type CatalogKind } from '@/components/cards/QuickDetails';
import { useAppStore } from '@/store/useAppStore';
import { PopularCarousel, type PopularItem } from './PopularCarousel';
import { DiscoverCarousel } from './DiscoverCarousel';
import { DestinationCarousel } from './DestinationCarousel';

type Category = 'all' | CatalogKind;

const CATEGORIES: { key: Category; label: string; emoji: string; list: string; railTitle: string }[] = [
  { key: 'all', label: 'Tous', emoji: '🧭', list: '/search', railTitle: '' },
  { key: 'accommodation', label: 'Logement', emoji: '🏨', list: '/accommodations', railTitle: 'Logements les mieux notés' },
  { key: 'restaurant', label: 'Restaurants', emoji: '🍽️', list: '/restaurants', railTitle: 'Restaurants les mieux notés' },
  { key: 'vehicle', label: 'Véhicules', emoji: '🚗', list: '/vehicles', railTitle: 'Véhicules les mieux notés' },
];

interface ServiceCard {
  to: string;
  label: string;
  cta: string;
  image: string;
  icon: LucideIcon;
}

const SERVICES: ServiceCard[] = [
  { to: '/accommodations', label: 'Logement', cta: 'Réserver', image: IMG.hotelExterior1, icon: BedDouble },
  { to: '/restaurants', label: 'Restaurants', cta: 'Réserver', image: IMG.restaurant1, icon: UtensilsCrossed },
  { to: '/vehicles', label: 'Véhicules', cta: 'Réserver', image: IMG.suv5, icon: Car },
];

const KIND_POOL: Record<CatalogKind, { id: string; rating: number; featured?: boolean }[]> = {
  accommodation: ACCOMMODATIONS,
  restaurant: RESTAURANTS,
  vehicle: VEHICLES,
};

/** Featured items first, then the best rated ones. */
function topIds(kind: CatalogKind, count: number): string[] {
  return [...KIND_POOL[kind]]
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.rating - a.rating)
    .slice(0, count)
    .map((x) => x.id);
}

function toCards(ids: string[]): CatalogCardItem[] {
  return ids.map(catalogItem).filter((x): x is CatalogCardItem => x !== null);
}

const toPopular = (c: CatalogCardItem): PopularItem => ({ id: c.id, to: c.to, name: c.name, image: c.image, city: c.city, rating: c.rating, reviews: c.reviews, price: c.price, kindLabel: c.kindLabel });

/** Three popular offers (one dot each): one accommodation, one restaurant, one vehicle. */
const POPULAR: PopularItem[] = toCards([...topIds('accommodation', 1), ...topIds('restaurant', 1), ...topIds('vehicle', 1)]).map(toPopular);

/** Best offers shown under a category tab. */
const TOP_BY_KIND: Record<CatalogKind, CatalogCardItem[]> = {
  accommodation: toCards(topIds('accommodation', 6)),
  restaurant: toCards(topIds('restaurant', 6)),
  vehicle: toCards(topIds('vehicle', 6)),
};

const SUGGESTED: CatalogCardItem[] = toCards([...topIds('accommodation', 2), ...topIds('restaurant', 2), ...topIds('vehicle', 2)]);

function RoundArrow({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-900 transition-colors hover:bg-ink-200">
      <ArrowRight size={18} />
    </Link>
  );
}

/** Square photo cards in a horizontal rail (recently viewed, best offers of a category). */
function ItemRail({
  items,
  favorites,
  onToggleFavorite,
  imageRadiusClass = 'rounded-[10px]',
}: {
  items: CatalogCardItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  imageRadiusClass?: string;
}) {
  return (
    <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto no-scrollbar scroll-px-4 px-4">
      {items.map((it) => {
        const fav = favorites.includes(it.id);
        return (
          <li key={it.id} className="relative w-[138px] shrink-0 snap-start">
            <Link to={it.to} className="group block">
              <div className={`h-[138px] overflow-hidden ${imageRadiusClass} bg-ink-100`}>
                <img src={it.image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
              </div>
              <p className="mt-2 truncate text-[14px] font-semibold text-ink-900">{it.name}</p>
              <p className="flex items-center gap-1 truncate text-[12.5px] text-ink-500">
                {it.city} ·
                <Star size={11} className="fill-star text-star" aria-hidden="true" />
                <span className="text-ink-700">{it.rating.toFixed(1)}</span>
              </p>
            </Link>
            <button
              type="button"
              onClick={() => onToggleFavorite(it.id)}
              aria-label={fav ? `Retirer ${it.name} des favoris` : `Ajouter ${it.name} aux favoris`}
              aria-pressed={fav}
              className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center transition-transform active:scale-90"
            >
              <Heart size={22} strokeWidth={2} className={`drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] ${fav ? 'fill-danger text-white' : 'fill-black/30 text-white'}`} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function HomeScreen() {
  const navigate = useNavigate();
  const user = useAppStore((s) => s.user);
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const recentlyViewed = useAppStore((s) => s.recentlyViewed);
  const bookings = useAppStore((s) => s.bookings);
  const upcoming = bookings.filter((b) => b.status === 'confirmed' || b.status === 'ongoing').length;
  const [category, setCategory] = useState<Category>('all');
  const [searchCity, setSearchCity] = useState<City | 'all'>('all');
  const current = CATEGORIES.find((c) => c.key === category)!;

  const recent = useMemo(() => toCards(recentlyViewed), [recentlyViewed]);

  const buildSearchUrl = () => {
    const p = new URLSearchParams();
    if (category !== 'all') p.set('kind', category);
    if (searchCity !== 'all') p.set('city', searchCity);
    const qs = p.toString();
    return qs ? `/search?${qs}` : '/search';
  };

  const withCity = (path: string) => (searchCity === 'all' ? path : `${path}?city=${encodeURIComponent(searchCity)}`);

  return (
    <div className="relative flex flex-col flex-1 min-h-0 bg-brand-900 screen-in">
      <header className="shrink-0 px-4 pt-3 sm:pt-12 pb-4 flex items-center gap-3 text-white">
        <div className="flex-1 min-w-0">
          <LogoInline size={26} variant="light" />
        </div>
        <Link
          to="/notifications"
          aria-label={`Notifications${upcoming ? ` (${upcoming} nouvelles)` : ''}`}
          className="relative h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-white ring-1 ring-white/15"
        >
          <Bell size={19} />
          {upcoming > 0 && <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-brand-900" />}
        </Link>
        <Link to="/profile" aria-label="Profil" className="rounded-full ring-2 ring-white/20">
          <Avatar src={user.avatar} name={user.name} size={40} />
        </Link>
      </header>

      {/* Rounded top edge of the white sheet. Kept outside the scroller: a scrolling element's
          own border-radius is not reliably painted by mobile browsers. */}
      <div aria-hidden="true" className="h-2 shrink-0 rounded-t-[28px] bg-white" />
      <main className="flex-1 min-h-0 overflow-y-auto no-scrollbar bg-white px-4 pb-28">
        {/* 1. Search bar (with city dropdown filter) + categories + services — first thing on screen */}
        <section className="mt-3" aria-label="Rechercher">
          <div className="flex h-[54px] w-full items-center rounded-full border border-ink-100 bg-white pl-3 pr-1.5 shadow-[0_4px_18px_rgba(15,26,20,0.12)] transition-shadow focus-within:shadow-[0_6px_22px_rgba(15,26,20,0.16)]">
            <button
              type="button"
              onClick={() => navigate(buildSearchUrl())}
              className="flex flex-1 min-w-0 items-center gap-2.5 text-left text-[14px] font-semibold text-ink-900"
            >
              <Search size={18} strokeWidth={2.4} className="shrink-0 text-brand-700" />
              <span className="truncate">Commencer votre recherche</span>
            </button>
            <div className="mx-1.5 h-6 w-px bg-ink-200 shrink-0" aria-hidden="true" />
            <label className="relative flex shrink-0 items-center">
              <MapPin size={13} className="pointer-events-none absolute left-2.5 text-brand-700" />
              <select
                aria-label="Choisir la ville de recherche"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value as City | 'all')}
                className="h-9 max-w-[116px] appearance-none rounded-full bg-brand-50 pl-7 pr-6 text-[12px] font-bold text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-600"
              >
                <option value="all">Villes</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} className="pointer-events-none absolute right-2 text-brand-800" />
            </label>
          </div>

          <div className="-mx-4 mt-4 flex gap-2.5 overflow-x-auto no-scrollbar px-4 pb-2 pt-0.5" role="group" aria-label="Catégories">
            {CATEGORIES.map((c) => {
              const active = c.key === category;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c.key)}
                  className={`flex h-[46px] shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors ${
                    active ? 'border-ink-200 bg-ink-100 text-ink-900 shadow-[inset_0_1px_3px_rgba(15,26,20,0.08)]' : 'border-ink-100 bg-white text-ink-700 shadow-[0_2px_8px_rgba(15,26,20,0.08)] hover:text-ink-900'
                  }`}
                >
                  <span className="text-[19px] leading-none" aria-hidden="true">
                    {c.emoji}
                  </span>
                  {c.label}
                </button>
              );
            })}
            <Link
              to={withCity('/experiences')}
              className="flex h-[46px] shrink-0 items-center gap-2 rounded-full border border-ink-100 bg-white px-4 text-[14px] font-semibold text-ink-700 shadow-[0_2px_8px_rgba(15,26,20,0.08)] hover:text-ink-900"
            >
              <span className="text-[19px] leading-none" aria-hidden="true">🎉</span>
              Expérience
            </Link>
          </div>

          {/* "Tous" → the three services to book; a category → its best offers */}
          <div className="mt-4 screen-in" key={category}>
            {category === 'all' ? (
              <>
                <h2 className="mb-3 text-[15px] font-bold text-ink-900">Nos services</h2>
                <div className="grid grid-cols-3 gap-3">
                  {SERVICES.map(({ to, label, cta, image, icon: Icon }) => (
                    <Link key={to} to={withCity(to)} className="group flex flex-col overflow-hidden rounded-[10px] bg-white shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
                      <div className="relative h-[116px] bg-ink-100">
                        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                        <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-[9px] bg-white/95 text-brand-700 shadow-card">
                          <Icon size={15} />
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-2.5">
                        <span className="text-[12px] font-bold leading-tight text-ink-900">{label}</span>
                        <span className="mt-auto inline-flex h-8 w-full items-center justify-center gap-1 rounded-full bg-brand-700 text-[11px] font-bold text-white shadow-[0_4px_10px_rgba(26,107,69,0.35)] transition-colors group-hover:bg-brand-800 group-active:bg-brand-900">
                          {cta} <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-[15px] font-bold text-ink-900">{current.railTitle}</h2>
                  <RoundArrow to={withCity(current.list)} label={`Voir tout : ${current.label}`} />
                </div>
                <ItemRail items={TOP_BY_KIND[category]} favorites={favorites} onToggleFavorite={toggleFavorite} />
              </>
            )}
          </div>
        </section>

        {/* 2. Popular offers */}
        <section className="mt-6">
          <SectionHeader title="Offres populaires" to={buildSearchUrl()} />
          <PopularCarousel items={POPULAR} favorites={favorites} onToggleFavorite={toggleFavorite} interval={3000} />
        </section>

        {/* 3. Les villes les plus visitées */}
        <section className="mt-6" aria-labelledby="destination-title">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="destination-title" className="text-[15px] font-bold text-ink-900">
              Les villes les plus visitées
            </h2>
            <Link to="/accommodations" className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-700">
              Explorer <ArrowRight size={14} />
            </Link>
          </div>
          <DestinationCarousel />
        </section>

        {/* 4. Expérience — major events & Day/Night hotspots */}
        <section className="mt-6" aria-labelledby="experience-title">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 id="experience-title" className="text-[15px] font-bold text-ink-900">
                Expérience
              </h2>
              <p className="text-[12px] text-ink-500">Sorties Day & Night et grands événements</p>
            </div>
            <RoundArrow to="/experiences" label="Voir toutes les expériences" />
          </div>
          <DiscoverCarousel interval={3000} />
        </section>

        {/* 5. Advertising — golden "offer" treatment */}
        <Link to="/vehicles" className="gold-border mt-6 block rounded-[12px] p-[2px] shadow-card">
          <div className="relative overflow-hidden rounded-[10px] bg-brand-900 text-white">
            <span className="gold-shine" aria-hidden="true" />
            <div className="flex items-stretch">
              <div className="relative flex-1 px-4 py-4">
                <span className="gold-badge inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-brand-950">
                  <Sparkles size={10} /> Offre du jour
                </span>
                <p className="gold-text mt-2 text-[26px] font-extrabold leading-none">-10%</p>
                <p className="mt-1.5 text-[12px] leading-snug text-white/90">Réserve ton véhicule avant le déplacement et bénéficie de 10 % aujourd’hui.</p>
                <span className="gold-badge mt-3 inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-[11px] font-extrabold text-brand-950">
                  Réserver un véhicule <ArrowRight size={13} />
                </span>
              </div>
              <div className="relative w-[38%]">
                <img src={IMG.suv1} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/40 to-transparent" />
                <span className="absolute right-3 top-3 rounded-full bg-brand-950/70 px-2 py-0.5 text-[10px] font-bold text-[#F6E27A] ring-1 ring-[#E8C547]/70">-10%</span>
              </div>
            </div>
          </div>
        </Link>

        {/* 6. Recently viewed (or suggestions when nothing was opened yet) */}
        <section className="mt-6" aria-labelledby="recent-title">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="recent-title" className="text-[15px] font-bold text-ink-900">
              {recent.length > 0 ? 'Récemment consultés' : 'Suggestions pour vous'}
            </h2>
            <RoundArrow to="/search" label="Tout rechercher" />
          </div>
          <ItemRail
            items={recent.length > 0 ? recent : SUGGESTED}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            imageRadiusClass="rounded-[10px]"
          />
        </section>
      </main>

      <AssistantFab />
      <BottomNav />
    </div>
  );
}
