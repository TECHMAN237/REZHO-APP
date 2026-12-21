import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BedDouble, Check, ChevronRight, Clock, Maximize2, Users } from 'lucide-react';
import { ACCOMMODATIONS, AMENITY_LABEL, formatFCFA } from '@rezho/shared';
import { Button, Rating } from '@/components/ui';
import { LocationMap } from '@/components/cards/LocationMap';
import { AMENITY_ICON } from '@/lib/amenities';
import { getRoomDetails } from '@/lib/rooms';
import { useGoBack } from '@/lib/navigation';

/** Full page of one room: photo gallery, key facts, equipment, what is included and the stay rules. */
export function RoomDetailScreen() {
  const { id, roomId } = useParams();
  const navigate = useNavigate();
  const item = ACCOMMODATIONS.find((a) => a.id === id);
  const room = item?.rooms.find((r) => r.id === roomId);
  const [slide, setSlide] = useState(0);
  const goBack = useGoBack(item ? `/accommodations/${item.id}` : '/accommodations');

  if (!item) return <Navigate to="/accommodations" replace />;
  if (!room) return <Navigate to={`/accommodations/${item.id}`} replace />;
  const info = getRoomDetails(item, room);
  const others = item.rooms.filter((r) => r.id !== room.id);

  const facts = [
    { icon: BedDouble, label: 'Lit', value: room.bed },
    { icon: Users, label: 'Capacité', value: `${room.capacity} pers.` },
    { icon: Maximize2, label: 'Surface', value: `${info.surface} m²` },
  ];

  return (
    <div className="relative flex flex-col flex-1 min-h-0 bg-brand-50 screen-in">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-4">
        <div className="relative h-[290px] shrink-0 bg-ink-100">
          <div
            className="flex h-full w-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
            onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            aria-label="Photos de la chambre"
          >
            {info.images.map((src, i) => (
              <img key={src} src={src} alt={`${room.name} photo ${i + 1}`} className="h-full w-full shrink-0 snap-center object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
            ))}
          </div>
          <div className="absolute top-3 sm:top-12 left-4 right-4 flex items-center justify-between">
            <button type="button" aria-label="Retour" onClick={goBack} className="h-10 w-10 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-ink-900">
              <ArrowLeft size={20} />
            </button>
          </div>
          <span className="absolute bottom-8 right-4 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">
            {slide + 1}/{info.images.length}
          </span>
        </div>

        <div className="-mt-5 relative rounded-t-[24px] bg-brand-50 px-4 pt-5">
          <h1 className="text-[20px] font-extrabold text-ink-900">{room.name}</h1>
          <Link to={`/accommodations/${item.id}`} className="mt-1 inline-flex items-center gap-2 text-[12px] text-ink-500">
            <span className="font-semibold text-brand-700">{item.name}</span>
            <Rating value={item.rating} size={12} />
            <ChevronRight size={14} />
          </Link>

          <dl className="mt-4 grid grid-cols-3 gap-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-[12px] bg-white p-3 shadow-card">
                <Icon size={18} className="text-brand-700" aria-hidden="true" />
                <dt className="mt-1.5 text-[10px] text-ink-500">{label}</dt>
                <dd className="text-[12px] font-bold text-ink-900 leading-snug">{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-5 mb-2 text-[14px] font-bold text-ink-900">Description</h2>
          <p className="text-[13px] leading-relaxed text-ink-700">{info.description}</p>

          <h2 className="mt-5 mb-2 text-[14px] font-bold text-ink-900">Photos ({info.images.length})</h2>
          <div className="grid grid-cols-3 gap-2">
            {info.images.map((src, i) => (
              <img key={src} src={src} alt={`${room.name} miniature ${i + 1}`} className="h-20 w-full rounded-[10px] bg-ink-100 object-cover" loading="lazy" />
            ))}
          </div>

          <h2 className="mt-5 mb-2 text-[14px] font-bold text-ink-900">Équipements de la chambre</h2>
          <ul className="grid grid-cols-3 gap-2">
            {room.amenities.map((a) => {
              const Icon = AMENITY_ICON[a];
              return (
                <li key={a} className="flex flex-col items-center gap-1.5 rounded-[12px] bg-white py-3 px-1 shadow-card">
                  <Icon size={20} className="text-brand-700" aria-hidden="true" />
                  <span className="text-[10px] font-medium text-ink-700 text-center leading-tight">{AMENITY_LABEL[a]}</span>
                </li>
              );
            })}
          </ul>

          <h2 className="mt-5 mb-2 text-[14px] font-bold text-ink-900">Inclus dans la chambre</h2>
          <ul className="rounded-[14px] bg-white p-3 shadow-card space-y-2">
            {info.included.map((x) => (
              <li key={x} className="flex items-center gap-2.5 text-[13px] text-ink-900">
                <Check size={16} className="shrink-0 text-brand-600" aria-hidden="true" /> {x}
              </li>
            ))}
          </ul>

          <h2 className="mt-5 mb-2 text-[14px] font-bold text-ink-900">Conditions du séjour</h2>
          <dl className="rounded-[14px] bg-white p-3 shadow-card divide-y divide-ink-100">
            {info.policies.map((p) => (
              <div key={p.label} className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0 text-[12px]">
                <dt className="flex items-center gap-2 text-ink-500">
                  <Clock size={14} className="text-brand-700" aria-hidden="true" /> {p.label}
                </dt>
                <dd className="font-semibold text-ink-900 text-right">{p.value}</dd>
              </div>
            ))}
          </dl>

          {others.length > 0 && (
            <>
              <h2 className="mt-5 mb-2 text-[14px] font-bold text-ink-900">Autres chambres de l’établissement</h2>
              <ul className="space-y-2">
                {others.map((r) => (
                  <li key={r.id}>
                    <Link to={`/accommodations/${item.id}/rooms/${r.id}`} replace className="flex items-center gap-3 rounded-[14px] bg-white p-2.5 shadow-card">
                      <img src={r.image} alt="" className="h-12 w-12 rounded-[10px] object-cover" loading="lazy" />
                      <span className="flex-1 min-w-0">
                        <span className="block truncate text-[13px] font-bold text-ink-900">{r.name}</span>
                        <span className="block text-[11px] text-ink-500">
                          {r.bed} · {formatFCFA(r.pricePerNight)} / nuit
                        </span>
                      </span>
                      <ChevronRight size={16} className="text-ink-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <section className="mt-6" aria-labelledby="room-location-title">
            <h2 id="room-location-title" className="mb-2 text-[14px] font-bold text-ink-900">
              Localisation & à proximité
            </h2>
            <LocationMap
              name={item.name}
              address={item.address}
              city={item.city}
              distanceKm={item.distanceKm}
              icon={BedDouble}
              currentKind="accommodation"
            />
          </section>
        </div>
      </div>

      <div className="shrink-0 border-t border-ink-100 bg-white px-4 pt-3 pb-4 flex items-center gap-4">
        <div>
          <p className="text-[18px] font-extrabold text-ink-900 leading-none">{formatFCFA(room.pricePerNight)}</p>
          <p className="text-[11px] text-ink-500 mt-0.5">/ nuit</p>
        </div>
        <Button size="lg" className="flex-1" onClick={() => navigate(`/booking/accommodation/${item.id}?room=${room.id}`)}>
          Réserver cette chambre
        </Button>
      </div>
    </div>
  );
}
