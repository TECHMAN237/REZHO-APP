import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Clock, MapPin, Moon, SearchX, Sun } from 'lucide-react';
import { CITIES, matches, type City } from '@rezho/shared';
import { Badge, Chip, EmptyState, Rating } from '@/components/ui';
import { Screen } from '@/components/layout/Screen';
import { AssistantFab } from '@/components/layout/AssistantFab';
import { CITY_EXPERIENCES, type ExperiencePeriod } from '@/lib/experiences';

const DAY_CATS = ['Tous', 'Musée', 'Parc d’attraction', 'Cinéma', 'Loisirs & Nature'] as const;
const NIGHT_CATS = ['Tous', 'Boîte de nuit', 'Snack-bar', 'Lounge & Rooftop', 'Cabaret'] as const;

export function ExperiencesScreen() {
  const [params, setParams] = useSearchParams();
  const initialPeriod = params.get('period') === 'night' ? 'night' : 'day';
  const city = (params.get('city') as City | null) ?? 'all';
  const [period, setPeriod] = useState<ExperiencePeriod>(initialPeriod);
  const [category, setCategory] = useState<string>('Tous');
  const [query, setQuery] = useState('');

  const categories = period === 'day' ? DAY_CATS : NIGHT_CATS;

  const setCity = (v: string) => {
    const next = new URLSearchParams(params);
    if (v === 'all') next.delete('city');
    else next.set('city', v);
    setParams(next, { replace: true });
  };

  const switchPeriod = (p: ExperiencePeriod) => {
    setPeriod(p);
    setCategory('Tous');
  };

  const list = useMemo(() => {
    return CITY_EXPERIENCES.filter(
      (e) =>
        e.period === period &&
        (city === 'all' || e.city === city) &&
        (category === 'Tous' || e.category === category) &&
        matches(`${e.name} ${e.city} ${e.neighborhood} ${e.category} ${e.description}`, query),
    );
  }, [period, city, category, query]);

  return (
    <div className="relative flex flex-col flex-1 min-h-0">
      <Screen
        topBar={{
          back: '/home',
          title: city === 'all' ? 'Coins forts & Expériences' : `Expériences · ${city}`,
        }}
        withNav={false}
      >
        {/* Day / Night toggle */}
        <div
          className="mb-3 grid grid-cols-2 gap-1.5 rounded-full bg-white p-1.5 shadow-card"
          role="tablist"
          aria-label="Catégorie Jour ou Nuit"
        >
          <button
            type="button"
            role="tab"
            aria-selected={period === 'day'}
            onClick={() => switchPeriod('day')}
            className={`flex h-10 items-center justify-center gap-2 rounded-full text-[13px] font-bold transition-all ${
              period === 'day'
                ? 'bg-brand-700 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            <Sun size={16} /> Day
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={period === 'night'}
            onClick={() => switchPeriod('night')}
            className={`flex h-10 items-center justify-center gap-2 rounded-full text-[13px] font-bold transition-all ${
              period === 'night'
                ? 'bg-brand-900 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            <Moon size={16} /> Night
          </button>
        </div>

        {/* City dropdown & search */}
        <div className="mb-3 flex gap-2">
          <label className="relative flex-1">
            <MapPin size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
            <select
              aria-label="Filtrer par ville"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-10 w-full appearance-none rounded-full border border-ink-200 bg-white pl-8 pr-8 text-[13px] font-semibold text-ink-900 focus:border-brand-600 focus:outline-none"
            >
              <option value="all">Toutes les villes</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500" />
          </label>
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={period === 'day' ? 'Musée, cinéma, parc…' : 'Boîte de nuit, snack-bar, lounge…'}
          aria-label="Rechercher une expérience"
          className="mb-3 h-10 w-full rounded-full border border-ink-200 bg-white px-4 text-[13px] focus:border-brand-600 focus:outline-none"
        />

        {/* Sub-category chips */}
        <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
          {categories.map((cat) => (
            <Chip key={cat} active={category === cat} onClick={() => setCategory(cat)}>
              {cat}
            </Chip>
          ))}
        </div>

        <p className="mb-2.5 text-[12px] text-ink-500">
          {period === 'day'
            ? 'Musées, parcs d’attraction, cinémas et sorties en journée'
            : 'Boîtes de nuit, snack-bars, lounges et soirées animées'}
        </p>

        {list.length === 0 ? (
          <EmptyState
            icon={<SearchX size={28} />}
            title="Aucun lieu trouvé"
            text="Essayez une autre ville ou une autre catégorie."
          />
        ) : (
          <ul className="space-y-3.5 pb-20">
            {list.map((exp) => (
              <li key={exp.id} className="overflow-hidden rounded-[18px] bg-white shadow-card">
                <div className="relative h-[180px] bg-ink-100">
                  <img src={exp.image} alt={exp.name} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3">
                    <Badge tone={exp.period === 'night' ? 'info' : 'brand'}>{exp.category}</Badge>
                  </span>
                  <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    <Clock size={11} /> {exp.openingHours}
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[15px] font-bold text-ink-900 leading-snug">{exp.name}</h2>
                    <Rating value={exp.rating} count={exp.reviews} />
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-[11.5px] text-ink-500">
                    <MapPin size={12} /> {exp.neighborhood}, {exp.city}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink-700">{exp.description}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5">
                    <span className="text-[12.5px] font-bold text-brand-700">{exp.priceRange}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-800">
                      {exp.period === 'day' ? <Sun size={12} /> : <Moon size={12} />}
                      {exp.period === 'day' ? 'Day' : 'Night'}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Screen>
      <AssistantFab bottom={20} />
    </div>
  );
}
