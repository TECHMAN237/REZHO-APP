import { IMG, type City } from '@rezho/shared';

export type ExperiencePeriod = 'day' | 'night';

export type ExperienceCategory =
  | 'Boîte de nuit'
  | 'Snack-bar'
  | 'Lounge & Rooftop'
  | 'Cabaret'
  | 'Musée'
  | 'Parc d’attraction'
  | 'Cinéma'
  | 'Loisirs & Nature';

export interface CityExperience {
  id: string;
  name: string;
  city: City;
  neighborhood: string;
  period: ExperiencePeriod;
  category: ExperienceCategory;
  description: string;
  openingHours: string;
  rating: number;
  reviews: number;
  priceRange: string;
  image: string;
}

export interface TouristDestination {
  id: string;
  name: string;
  city: City;
  region: string;
  tag: string;
  description: string;
  image: string;
}

/** Iconic tourist destinations across Cameroon shown in the Home "Destination" carousel. */
export const TOURIST_DESTINATIONS: TouristDestination[] = [
  {
    id: 'dest_lobe',
    name: 'Chutes de la Lobé',
    city: 'Kribi',
    region: 'Sud',
    tag: 'Merveille naturelle',
    description: 'Des cascades spectaculaires qui se jettent directement dans l’océan Atlantique.',
    image: IMG.beach1,
  },
  {
    id: 'dest_mt_cameroon',
    name: 'Mont Cameroun',
    city: 'Buea',
    region: 'Sud-Ouest',
    tag: 'Aventure & Trek',
    description: 'Le plus haut sommet d’Afrique de l’Ouest, entre sentiers volcaniques et nuages.',
    image: IMG.palm1,
  },
  {
    id: 'dest_limbe',
    name: 'Plages & Jardin de Limbé',
    city: 'Limbe',
    region: 'Sud-Ouest',
    tag: 'Nature & Océan',
    description: 'Sable noir volcanique, jardin botanique centenaire et sanctuaire de la faune.',
    image: IMG.beach2,
  },
  {
    id: 'dest_yaounde',
    name: 'Colline du Mont Fébé',
    city: 'Yaoundé',
    region: 'Centre',
    tag: 'Panorama & Culture',
    description: 'Vue imprenable sur la ville aux sept collines, monastère bénédictin et golf.',
    image: IMG.city1,
  },
  {
    id: 'dest_bamenda',
    name: 'Hauts-Plateaux & Chefferies',
    city: 'Bamenda',
    region: 'Nord-Ouest',
    tag: 'Patrimoine Royal',
    description: 'Paysages verdoyants, cascades et traditions royales des Grassfields.',
    image: IMG.resort,
  },
];

/** City hotspots split into "Day" (museums, parks, cinemas…) and "Night" (nightclubs, snack bars, lounges…). */
export const CITY_EXPERIENCES: CityExperience[] = [
  // --- NIGHT ---
  {
    id: 'exp_n_dla_1',
    name: 'Opium Club Douala',
    city: 'Douala',
    neighborhood: 'Bonapriso',
    period: 'night',
    category: 'Boîte de nuit',
    description: 'Club emblématique de Bonapriso avec DJ sets afrobeats, makossa et carré VIP.',
    openingHours: '22h00 – 05h00',
    rating: 4.7,
    reviews: 184,
    priceRange: 'Dès 10 000 FCFA',
    image: IMG.eventConcert,
  },
  {
    id: 'exp_n_dla_2',
    name: 'Le Famous Snack-Bar',
    city: 'Douala',
    neighborhood: 'Akwa',
    period: 'night',
    category: 'Snack-bar',
    description: 'Ambiance chaleureuse, grillades braisées, cocktails maison et musique live.',
    openingHours: '18h00 – 03h00',
    rating: 4.6,
    reviews: 142,
    priceRange: 'Dès 5 000 FCFA',
    image: IMG.restaurant4,
  },
  {
    id: 'exp_n_dla_3',
    name: 'Sky Lounge Bonanjo',
    city: 'Douala',
    neighborhood: 'Bonanjo',
    period: 'night',
    category: 'Lounge & Rooftop',
    description: 'Terrasse panoramique vue sur le Wouri, tapas raffinés et soirées lounge.',
    openingHours: '19h00 – 02h00',
    rating: 4.8,
    reviews: 96,
    priceRange: 'Dès 8 000 FCFA',
    image: IMG.hotelNight,
  },
  {
    id: 'exp_n_yde_1',
    name: 'San Francisco Club',
    city: 'Yaoundé',
    neighborhood: 'Bastos',
    period: 'night',
    category: 'Boîte de nuit',
    description: 'Le rendez-vous nocturne incontournable de Bastos avec piste animée et shows.',
    openingHours: '22h30 – 05h30',
    rating: 4.8,
    reviews: 210,
    priceRange: 'Dès 10 000 FCFA',
    image: IMG.eventDance,
  },
  {
    id: 'exp_n_yde_2',
    name: 'Carrefour Joie Snack-Bar',
    city: 'Yaoundé',
    neighborhood: 'Bastos',
    period: 'night',
    category: 'Snack-bar',
    description: 'Ambiance conviviale, poissons braisés, brochettes et musique bikutsi en soirée.',
    openingHours: '17h30 – 02h30',
    rating: 4.5,
    reviews: 128,
    priceRange: 'Dès 4 500 FCFA',
    image: IMG.restaurant2,
  },
  {
    id: 'exp_n_yde_3',
    name: 'Le Cabaret de l’Hippodrome',
    city: 'Yaoundé',
    neighborhood: 'Centre-ville',
    period: 'night',
    category: 'Cabaret',
    description: 'Orchestre live chaque soir, danse et cuisine camerounaise tardive.',
    openingHours: '20h00 – 04h00',
    rating: 4.6,
    reviews: 89,
    priceRange: 'Dès 6 000 FCFA',
    image: IMG.hotelNight2,
  },
  {
    id: 'exp_n_kbi_1',
    name: 'Ocean Breeze Beach Club',
    city: 'Kribi',
    neighborhood: 'Plage de Mpalla',
    period: 'night',
    category: 'Lounge & Rooftop',
    description: 'Cocktails les pieds dans le sable, feu de camp et DJ set au bord de l’océan.',
    openingHours: '19h00 – 03h00',
    rating: 4.9,
    reviews: 115,
    priceRange: 'Dès 5 000 FCFA',
    image: IMG.pool1,
  },
  {
    id: 'exp_n_lmb_1',
    name: 'Down Beach Night Lounge',
    city: 'Limbe',
    neighborhood: 'Down Beach',
    period: 'night',
    category: 'Snack-bar',
    description: 'Ambiance festive en bord de mer, grillades de poisson frais et musique live.',
    openingHours: '18h00 – 02h00',
    rating: 4.6,
    reviews: 74,
    priceRange: 'Dès 4 000 FCFA',
    image: IMG.restaurant3,
  },
  {
    id: 'exp_n_bue_1',
    name: 'Molyko Nights Lounge',
    city: 'Buea',
    neighborhood: 'Molyko',
    period: 'night',
    category: 'Boîte de nuit',
    description: 'Le spot le plus animé de Molyko avec DJs locaux et soirées à thème.',
    openingHours: '21h00 – 04h00',
    rating: 4.5,
    reviews: 63,
    priceRange: 'Dès 5 000 FCFA',
    image: IMG.eventConcert,
  },
  {
    id: 'exp_n_bmd_1',
    name: 'Up Station Sky Bar',
    city: 'Bamenda',
    neighborhood: 'Up Station',
    period: 'night',
    category: 'Snack-bar',
    description: 'Soirées détente avec vue sur la vallée, boissons fraîches et grillades.',
    openingHours: '18h00 – 01h30',
    rating: 4.4,
    reviews: 51,
    priceRange: 'Dès 3 500 FCFA',
    image: IMG.restaurant1,
  },

  // --- DAY ---
  {
    id: 'exp_d_dla_1',
    name: 'Musée Maritime de Douala',
    city: 'Douala',
    neighborhood: 'Bonanjo',
    period: 'day',
    category: 'Musée',
    description: 'Histoire maritime du Cameroun, pirogues traditionnelles et expositions culturelles.',
    openingHours: '09h00 – 17h30',
    rating: 4.7,
    reviews: 156,
    priceRange: '3 000 FCFA',
    image: IMG.building1,
  },
  {
    id: 'exp_d_dla_2',
    name: 'CanalOlympia Bessengué',
    city: 'Douala',
    neighborhood: 'Bessengué',
    period: 'day',
    category: 'Cinéma',
    description: 'Salle de cinéma moderne projetant les derniers films internationaux et africains.',
    openingHours: '10h30 – 22h00',
    rating: 4.8,
    reviews: 245,
    priceRange: '2 500 – 5 000 FCFA',
    image: IMG.lobby,
  },
  {
    id: 'exp_d_dla_3',
    name: 'Parc d’Attraction Bonamoussadi',
    city: 'Douala',
    neighborhood: 'Bonamoussadi',
    period: 'day',
    category: 'Parc d’attraction',
    description: 'Manèges, espaces de jeux en plein air et détente pour toute la famille.',
    openingHours: '10h00 – 19h00',
    rating: 4.5,
    reviews: 112,
    priceRange: 'Dès 2 000 FCFA',
    image: IMG.hotelPool,
  },
  {
    id: 'exp_d_yde_1',
    name: 'Musée National du Cameroun',
    city: 'Yaoundé',
    neighborhood: 'Centre-ville',
    period: 'day',
    category: 'Musée',
    description: 'Ancien palais présidentiel abritant les trésors artistiques et historiques du pays.',
    openingHours: '09h00 – 17h00',
    rating: 4.8,
    reviews: 278,
    priceRange: '2 500 FCFA',
    image: IMG.hotelExterior1,
  },
  {
    id: 'exp_d_yde_2',
    name: 'CanalOlympia Yaoundé 1',
    city: 'Yaoundé',
    neighborhood: 'Université',
    period: 'day',
    category: 'Cinéma',
    description: 'Projections grand écran, son haute définition et espace détente.',
    openingHours: '11h00 – 22h00',
    rating: 4.7,
    reviews: 198,
    priceRange: '2 500 – 5 000 FCFA',
    image: IMG.building2,
  },
  {
    id: 'exp_d_yde_3',
    name: 'Bois Sainte-Anastasie',
    city: 'Yaoundé',
    neighborhood: 'Warda',
    period: 'day',
    category: 'Parc d’attraction',
    description: 'Parc urbain aménagé avec jeux, balades ombragées, détente et restauration.',
    openingHours: '08h30 – 19h00',
    rating: 4.6,
    reviews: 164,
    priceRange: '1 500 FCFA',
    image: IMG.palm1,
  },
  {
    id: 'exp_d_kbi_1',
    name: 'Balade en pirogue sur la Lobé',
    city: 'Kribi',
    neighborhood: 'Grand Batanga',
    period: 'day',
    category: 'Loisirs & Nature',
    description: 'Excursion guidée vers les chutes de la Lobé et découverte des rives tropicales.',
    openingHours: '08h00 – 17h30',
    rating: 4.9,
    reviews: 189,
    priceRange: 'Dès 5 000 FCFA',
    image: IMG.beach1,
  },
  {
    id: 'exp_d_lmb_1',
    name: 'Limbe Wildlife Centre',
    city: 'Limbe',
    neighborhood: 'Centre-ville',
    period: 'day',
    category: 'Loisirs & Nature',
    description: 'Sanctuaire de conservation des primates et visite guidée en pleine nature.',
    openingHours: '09h00 – 17h00',
    rating: 4.8,
    reviews: 134,
    priceRange: '5 000 FCFA',
    image: IMG.beach2,
  },
  {
    id: 'exp_d_bue_1',
    name: 'Parc & Sentier du Mont Cameroun',
    city: 'Buea',
    neighborhood: 'Upper Farms',
    period: 'day',
    category: 'Loisirs & Nature',
    description: 'Point de départ des randonnées guidées et balades panoramiques en altitude.',
    openingHours: '07h00 – 17h00',
    rating: 4.7,
    reviews: 92,
    priceRange: 'Dès 6 000 FCFA',
    image: IMG.resort,
  },
  {
    id: 'exp_d_bmd_1',
    name: 'Musée de Mankon',
    city: 'Bamenda',
    neighborhood: 'Mankon',
    period: 'day',
    category: 'Musée',
    description: 'Collection unique d’arts royaux, masques sculptés et histoire du royaume Mankon.',
    openingHours: '09h00 – 16h30',
    rating: 4.6,
    reviews: 67,
    priceRange: '2 000 FCFA',
    image: IMG.hotelExterior2,
  },
];
