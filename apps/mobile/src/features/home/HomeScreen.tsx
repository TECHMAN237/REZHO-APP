import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BedDouble, Bell, Car, Heart, Search, Sparkles, Star, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { ACCOMMODATIONS, IMG, RESTAURANTS, VEHICLES } from '@rezho/shared';
import { Avatar, SectionHeader } from '@/components/ui';
import { BottomNav } from '@/components/layout/BottomNav';
import { AssistantFab } from '@/components/layout/AssistantFab';
import { catalogItem, type CatalogCardItem, type CatalogKind } from '@/components/cards/QuickDetails';
import { useAppStore } from '@/store/useAppStore';
import { PopularCarousel, type PopularItem } from './PopularCarousel';

type Category = 'all' | CatalogKind;

const CATEGORIES: { key: Category; label: string; emoji: string; list: string }[] = [
  { key: 'all', label: 'Tous', emoji: '🧭', list: '/search' },
  { key: 'accommodation', label: 'Hébergements', emoji: '🏨', list: '/accommodations' },
  { key: 'restaurant', label: 'Restaurants', emoji: '🍽️', list: '/restaurants' },
  { key: 'vehicle', label: 'Véhicules', emoji: '🚗', list: '/vehicles' },
];

const DESTINATIONS = [
  { city: 'Kribi', image: IMG.beach2, text: 'Plages & chutes de la Lobé' },
  { city: 'Limbe', image: IMG.beach1, text: 'Sable noir & jardin botanique' },
  { city: 'Buea', image: IMG.city1, text: 'Au pied du Mont Cameroun' },
  { city: 'Douala', image: IMG.palm1, text: 'Capitale économique' },
  { city: 'Yaoundé', image: IMG.building1, text: 'La ville aux sept collines' },
];

interface ServiceCard {
  to: string;
  label: string;
  cta: string;
  image: string;
  icon: LucideIcon;
}

const SERVICES: ServiceCard[] = [
  { to: '/accommodations', label: 'Hébergements', cta: 'Réserver', image: IMG.hotelExterior1, icon: BedDouble },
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

const FEATURED_IDS = [...ACCOMMODATIONS, ...RESTAURANTS, ...VEHICLES].filter((x) => x.featured).map((x) => x.id);

const POPULAR: Record<Category, PopularItem[]> = {
  all: toCards(FEATURED_IDS).map(toPopular),
  accommodation: toCards(topIds('accommodation', 5)).map(toPopular),
  restaurant: toCards(topIds('restaurant', 5)).map(toPopular),
  vehicle: toCards(topIds('vehicle', 5)).map(toPopular),
};

const SUGGESTED: Record<Category, CatalogCardItem[]> = {
  all: toCards([...topIds('accommodation', 2), ...topIds('restaurant', 2), ...topIds('vehicle', 2)]),
  accommodation: toCards(topIds('accommodation', 6)),
  restaurant: toCards(topIds('restaurant', 6)),
  vehicle: toCards(topIds('vehicle', 6)),
};

function RoundArrow({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-900 transition-colors hover:bg-ink-200">
      <ArrowRight size={18} />
    </Link>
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
  const current = CATEGORIES.find((c) => c.key === category)!;

  const recent = useMemo(() => toCards(recentlyViewed).filter((x) => category === 'all' || x.kind === category), [recentlyViewed, category]);
  const rail = recent.length > 0 ? recent : SUGGESTED[category];
  const cityList = category === 'all' ? '/accommodations' : current.list;

  return (
    <div className="relative flex flex-col flex-1 min-h-0 bg-brand-900 screen-in">
      <header className="shrink-0 px-4 pt-3 sm:pt-12 pb-4 flex items-center gap-3 text-white">
        <div className="flex-1 min-w-0">
          <p className="text-[12px] text-white/70">Bonjour,</p>
          <h1 className="text-[17px] font-extrabold truncate">{user.name} 👋</h1>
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
        {/* Search — large pill, as on the reference */}
        <button
          type="button"
          onClick={() => navigate(category === 'all' ? '/search' : `/search?kind=${category}`)}
          className="mt-4 flex h-[56px] w-full items-center justify-center gap-2.5 rounded-full border border-ink-100 bg-white text-[15px] font-semibold text-ink-900 shadow-[0_4px_18px_rgba(15,26,20,0.12)] transition-shadow hover:shadow-[0_6px_22px_rgba(15,26,20,0.16)]"
        >
          <Search size={18} strokeWidth={2.4} />
          Commencer votre recherche
        </button>

        {/* Categories */}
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
        </div>

        {/* Recently viewed (or suggestions when nothing was opened yet in this category) */}
        <section className="mt-5" aria-labelledby="recent-title">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="recent-title" className="text-[20px] font-extrabold tracking-tight text-ink-900">
              {recent.length > 0 ? 'Récemment consultés' : 'Suggestions pour vous'}
            </h2>
            <RoundArrow to={current.list} label={`Voir tout : ${current.label}`} />
          </div>
          <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto no-scrollbar scroll-px-4 px-4">
            {rail.map((it) => {
              const fav = favorites.includes(it.id);
              return (
                <li key={it.id} className="relative w-[138px] shrink-0 snap-start">
                  <Link to={it.to} className="group block">
                    <div className="h-[138px] overflow-hidden rounded-[18px] bg-ink-100">
                      <img src={it.image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                    </div>
                    <p className="mt-2 truncate text-[14px] font-semibold text-ink-900">{it.name}</p>
                    <p className="flex items-center gap-1 truncate text-[12.5px] text-ink-500">
                      {it.city} ·
                      <Star size={11} className="fill-ink-900 text-ink-900" aria-hidden="true" />
                      <span className="text-ink-700">{it.rating.toFixed(1)}</span>
                    </p>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(it.id)}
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
        </section>

        {/* Destinations */}
        <section className="mt-6" aria-labelledby="dest-title">
          <h2 id="dest-title" className="mb-3 text-[20px] font-extrabold tracking-tight text-ink-900">
            Destinations pour vous
          </h2>
          <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto no-scrollbar scroll-px-4 px-4">
            {DESTINATIONS.map((d) => (
              <li key={d.city} className="w-[138px] shrink-0 snap-start">
                <Link to={`${cityList}?city=${encodeURIComponent(d.city)}`} className="group block">
                  <div className="h-[138px] overflow-hidden rounded-[18px] bg-ink-100">
                    <img src={d.image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                  </div>
                  <p className="mt-2 text-[14px] font-semibold text-ink-900">{d.city}</p>
                  <p className="text-[12.5px] leading-snug text-ink-500">{d.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Popular offers — auto-rotating cover-flow carousel, follows the selected category */}
        <section className="mt-6">
          <SectionHeader title="Offres populaires" to={current.list} />
          <PopularCarousel key={category} items={POPULAR[category]} favorites={favorites} onToggleFavorite={toggleFavorite} interval={3000} />
        </section>

        {/* Promo banner — golden "offer" treatment */}
        <Link to="/accommodations?promo=1" className="gold-border mt-4 block rounded-[18px] p-[2px] shadow-card">
          <div className="relative overflow-hidden rounded-[16px] bg-brand-900 text-white">
            <span className="gold-shine" aria-hidden="true" />
            <div className="flex items-stretch">
              <div className="relative flex-1 px-4 py-4">
                <span className="gold-badge inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-brand-950">
                  <Sparkles size={10} /> Offre limitée
                </span>
                <p className="gold-text mt-2 text-[24px] font-extrabold leading-none">Jusqu’à -20%</p>
                <p className="mt-1.5 text-[12px] text-white/85">sur une sélection d’hébergements</p>
                <span className="gold-badge mt-3 inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-[11px] font-extrabold text-brand-950">
                  Voir les offres <ArrowRight size={13} />
                </span>
              </div>
              <div className="relative w-[42%]">
                <img src={IMG.building2} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/40 to-transparent" />
                <span className="absolute right-3 top-3 rounded-full bg-brand-950/70 px-2 py-0.5 text-[10px] font-bold text-[#F6E27A] ring-1 ring-[#E8C547]/70">-20%</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Services — explicit call-to-action buttons */}
        <section className="mt-5">
          <SectionHeader title="Nos services" />
          <div className="grid grid-cols-3 gap-3">
            {SERVICES.map(({ to, label, cta, image, icon: Icon }) => (
              <Link key={to} to={to} className="group flex flex-col overflow-hidden rounded-[18px] bg-white shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
                <div className="relative h-[84px] bg-ink-100">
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
        </section>
      </main>

      <AssistantFab />
      <BottomNav />
    </div>
  );
}
