import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { ACCOMMODATIONS, RESTAURANTS, VEHICLES, formatFCFA } from '@rezho/shared';
import { Button, EmptyState, FavoriteButton, ListingCard, Rating } from '@/components/ui';
import { Screen } from '@/components/layout/Screen';
import { BottomNav } from '@/components/layout/BottomNav';
import { AssistantFab } from '@/components/layout/AssistantFab';
import { useAppStore } from '@/store/useAppStore';

export function FavoritesScreen() {
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const items = [
    ...ACCOMMODATIONS.filter((a) => favorites.includes(a.id)).map((a) => ({
      id: a.id,
      to: `/accommodations/${a.id}`,
      name: a.name,
      images: a.images,
      city: a.city,
      rating: a.rating,
      reviews: a.reviews,
      price: `${formatFCFA(a.pricePerNight)} / nuit`,
      kind: 'Logement',
      description: a.description,
    })),
    ...RESTAURANTS.filter((r) => favorites.includes(r.id)).map((r) => ({
      id: r.id,
      to: `/restaurants/${r.id}`,
      name: r.name,
      images: r.images,
      city: r.city,
      rating: r.rating,
      reviews: r.reviews,
      price: `env. ${formatFCFA(r.avgPrice)} / pers.`,
      kind: 'Restaurant',
      description: r.description,
    })),
    ...VEHICLES.filter((v) => favorites.includes(v.id)).map((v) => ({
      id: v.id,
      to: `/vehicles/${v.id}`,
      name: v.name,
      images: v.images,
      city: v.city,
      rating: v.rating,
      reviews: v.reviews,
      price: `${formatFCFA(v.pricePerDay)} / jour`,
      kind: 'Véhicule',
      description: v.description,
    })),
  ];

  return (
    <div className="relative flex flex-col flex-1 min-h-0">
      <Screen topBar={{ title: `Mes favoris (${items.length})` }} withNav>
        {items.length === 0 ? (
          <EmptyState
            icon={<Heart size={28} />}
            title="Aucun favori pour le moment"
            text="Appuyez sur le cœur d’un hébergement, restaurant ou véhicule pour le retrouver ici."
            action={
              <Link to="/home">
                <Button>Explorer</Button>
              </Link>
            }
          />
        ) : (
          <ul className="space-y-4 mt-1 pb-16">
            {items.map((it) => (
              <li key={it.id}>
                <ListingCard
                  title={it.name}
                  images={it.images}
                  moreTo={it.to}
                  topLeft={
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-brand-800 shadow-sm">
                      {it.kind}
                    </span>
                  }
                  topRight={<FavoriteButton active onToggle={() => toggleFavorite(it.id)} />}
                  footerLeft={<p className="text-[13.5px] font-bold text-brand-700">{it.price}</p>}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[15px] font-bold text-ink-900 truncate">{it.name}</p>
                    <Rating value={it.rating} count={it.reviews} />
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-ink-500">
                    <MapPin size={12} /> {it.city}
                  </p>
                  <p className="mt-2 clamp-2 text-[12px] leading-relaxed text-ink-700">{it.description}</p>
                </ListingCard>
              </li>
            ))}
          </ul>
        )}
      </Screen>
      <AssistantFab />
      <BottomNav />
    </div>
  );
}
