import { AMENITY_LABEL, IMG, type Accommodation, type RoomOption } from '@rezho/shared';

/** Interior photos used to complete a room gallery when the provider only uploaded a cover. */
const INTERIOR_PHOTOS = [IMG.room1, IMG.room2, IMG.room3, IMG.room4, IMG.room5, IMG.room6, IMG.room7, IMG.room8, IMG.room9, IMG.apt1, IMG.apt2, IMG.apt3, IMG.apt4];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Approximate surface (m²) from the room's name when the provider did not set one. */
function guessSurface(room: RoomOption): number {
  const n = room.name.toLowerCase();
  if (n.includes('entière')) return 180;
  if (n.includes('villa')) return 140;
  if (n.includes('présidentielle')) return 95;
  if (n.includes('bungalow')) return 60;
  if (n.includes('2 pièces') || n.includes('t2')) return 55;
  if (n.includes('studio') || n.includes('t1')) return 32;
  if (n.includes('junior')) return 38;
  if (n.includes('suite')) return 48;
  if (n.includes('exécutive')) return 34;
  if (n.includes('deluxe') || n.includes('vue') || n.includes('océan')) return 30;
  if (n.includes('simple')) return 16;
  if (n.includes('standard') || n.includes('classique') || n.includes('double')) return 22;
  return 18 + room.capacity * 4;
}

function lowerFirst(label: string): string {
  return label.startsWith('Wi-Fi') ? label : label.charAt(0).toLowerCase() + label.slice(1);
}

function joinFr(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`;
}

export interface RoomDetails {
  images: string[];
  surface: number;
  description: string;
  /** Items supplied with the room (linen, toiletries…). */
  included: string[];
  policies: { label: string; value: string }[];
}

export function getRoomDetails(acc: Accommodation, room: RoomOption): RoomDetails {
  const surface = room.surface ?? guessSurface(room);

  const images = [room.image, ...(room.images ?? []).filter((src) => src !== room.image)];
  if (images.length < 3) {
    const pool = INTERIOR_PHOTOS.filter((src) => !images.includes(src));
    const h = hash(`${acc.id}:${room.id}`);
    for (let k = 0; images.length < 3 && k < pool.length; k++) {
      const src = pool[(h + k * 5) % pool.length]!;
      if (!images.includes(src)) images.push(src);
    }
    const exterior = acc.images.find((src) => !images.includes(src));
    if (exterior) images.push(exterior);
  }

  const people = `${room.capacity} personne${room.capacity > 1 ? 's' : ''}`;
  const equipment = room.amenities.map((a) => lowerFirst(AMENITY_LABEL[a]));
  const description =
    room.description ??
    `${room.name} de ${surface} m² pouvant accueillir jusqu’à ${people}, au sein de ${acc.name} à ${acc.city}.` +
      (equipment.length ? ` Elle dispose de : ${joinFr(equipment)}.` : '');

  const included = ['Linge de lit et serviettes', 'Articles de toilette offerts', 'Eau minérale à l’arrivée'];
  if (acc.amenities.includes('wifi')) included.push('Wi-Fi gratuit dans la chambre');
  included.push(acc.type === 'hotel' ? 'Ménage quotidien' : 'Ménage en fin de séjour');
  if (acc.amenities.includes('breakfast')) included.push('Petit-déjeuner disponible en option');

  const policies = [
    { label: 'Arrivée', value: 'À partir de 14:00' },
    { label: 'Départ', value: 'Avant 12:00' },
    { label: 'Annulation', value: 'Gratuite jusqu’à 48 h avant l’arrivée' },
    { label: 'Tabac', value: 'Chambre non-fumeur' },
  ];

  return { images, surface, description, included, policies };
}
