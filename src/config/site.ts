export interface MobileAppConfig {
  id: 'android' | 'webapp';
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  /** Passez à true dès que l'application est en ligne */
  isLive: boolean;
  /** URL finale (ex: lien Google Play, lien APK ou URL de la Web App) */
  url: string;
  /** URL utilisée par le QR code tant que l'application n'est pas encore en ligne */
  previewUrl: string;
  ctaLabelLive: string;
  ctaLabelSoon: string;
}

export interface VehicleTier {
  id: 'berline' | 'confort' | 'van';
  name: string;
  examples: string;
  passengers: number;
  luggage: number;
  multiplier: number;
  minFare: number;
  features: string[];
}

export interface PopularRoute {
  from: string;
  to: string;
  duration: string;
  priceFrom: string;
  tag: string;
}

export const SITE_CONFIG = {
  brandName: 'GMH VTC',
  parentBrand: 'GMH Motors',
  parentUrl: 'https://gmhmotors.fr',
  bookingUrl: 'https://gmhmotors.fr/vtc',
  domain: 'https://gmhvtc.fr',
  city: 'Rennes',
  region: 'Bretagne',
  address: '280A Rue de Fougères, 35700 Rennes',
  phoneDisplay: '07 65 25 55 75',
  phoneHref: '+33765255575',
  /** Format international sans "+" ni espaces pour wa.me */
  whatsappNumber: '33765255575',
  email: 'contact@gmhmotors.fr',
  availability: '7j/7 • 24h/24 sur réservation',

  /** Formule d'estimation indicative (ajustable à tout moment) */
  pricing: {
    baseFare: 12,
    perKm: 1.9,
    minFare: 20,
    nightMultiplier: 1.2, // 22h - 6h
    roundTripDiscount: 0.05, // -5% sur l'aller-retour
  },

  /**
   * APPLICATIONS MOBILES & QR CODES
   * Quand vos applis sont prêtes, changez simplement `isLive: true` et collez votre vraie `url`.
   * Les QR codes se mettent à jour automatiquement !
   */
  apps: [
    {
      id: 'android',
      title: 'Application Android',
      subtitle: 'Pour smartphones Android',
      badge: 'Android',
      description:
        'Commandez votre chauffeur GMH VTC en quelques secondes, suivez votre réservation et retrouvez vos trajets habituels directement depuis votre téléphone Android.',
      highlights: [
        'Réservation express en 30 secondes',
        'Historique de vos trajets & factures',
        'Notifications en temps réel',
      ],
      isLive: false,
      url: 'https://play.google.com/store/apps/details?id=fr.gmhvtc.app',
      previewUrl: 'https://gmhvtc.fr/#applications',
      ctaLabelLive: 'Télécharger sur Android',
      ctaLabelSoon: 'Lancement imminent',
    },
    {
      id: 'webapp',
      title: 'Application Web (iOS & tous appareils)',
      subtitle: 'Pour iPhone, iPad & ordinateurs',
      badge: 'iPhone & Web',
      description:
        'Aucun téléchargement requis : scannez le QR code pour ouvrir la Web App GMH VTC et ajoutez-la à votre écran d’accueil comme une vraie application mobile.',
      highlights: [
        'Compatible iPhone (Safari), Android & PC',
        'Aucune installation sur l’App Store',
        'Accès direct à vos réservations 24h/24',
      ],
      isLive: false,
      url: 'https://app.gmhvtc.fr',
      previewUrl: 'https://gmhmotors.fr/vtc',
      ctaLabelLive: 'Ouvrir la Web App',
      ctaLabelSoon: 'Bientôt disponible',
    },
  ] satisfies MobileAppConfig[],

  vehicles: [
    {
      id: 'berline',
      name: 'Berline Premium',
      examples: 'Confort affaires & quotidien',
      passengers: 3,
      luggage: 3,
      multiplier: 1.0,
      minFare: 20,
      features: ['Wi-Fi à bord', 'Chargeurs USB-C / Lightning', 'Bouteilles d’eau'],
    },
    {
      id: 'confort',
      name: 'Berline Exécutive',
      examples: 'Espace étendu & trajets longue distance',
      passengers: 3,
      luggage: 3,
      multiplier: 1.25,
      minFare: 28,
      features: ['Confort supérieur', 'Wi-Fi & rafraîchissements', 'Attente offerte gare/aéroport'],
    },
    {
      id: 'van',
      name: 'Van / Groupe',
      examples: 'Sur demande • Familles & séminaires',
      passengers: 7,
      luggage: 7,
      multiplier: 1.65,
      minFare: 45,
      features: ['Jusqu’à 7 passagers', 'Grand volume bagages', 'Idéal groupes & événements'],
    },
  ] satisfies VehicleTier[],

  popularRoutes: [
    {
      from: 'Rennes Centre',
      to: 'Aéroport Rennes Saint-Jacques',
      duration: '15–20 min',
      priceFrom: 'Dès 25 €',
      tag: 'Aéroport',
    },
    {
      from: 'Gare de Rennes',
      to: 'Atalante Beaulieu / Cesson-Sévigné',
      duration: '15 min',
      priceFrom: 'Dès 20 €',
      tag: 'Business',
    },
    {
      from: 'Rennes',
      to: 'Saint-Grégoire / Chantepie',
      duration: '15–20 min',
      priceFrom: 'Dès 22 €',
      tag: 'Local',
    },
    {
      from: 'Rennes',
      to: 'Saint-Malo & Côte d’Émeraude',
      duration: '55–65 min',
      priceFrom: 'Sur devis',
      tag: 'Longue distance',
    },
    {
      from: 'Rennes',
      to: 'Aéroport Nantes Atlantique',
      duration: '1h15–1h30',
      priceFrom: 'Sur devis',
      tag: 'Aéroport',
    },
    {
      from: 'Rennes',
      to: 'Paris / Orly / Roissy CDG',
      duration: '3h30–4h00',
      priceFrom: 'Sur devis',
      tag: 'Longue distance',
    },
  ] satisfies PopularRoute[],

  faq: [
    {
      question: 'Comment réserver un chauffeur privé GMH VTC à Rennes ?',
      answer:
        'Les réservations et le paiement en ligne s’effectuent directement sur notre espace officiel gmhmotors.fr/vtc. Vous pouvez aussi nous joindre par téléphone au 07 65 25 55 75 pour toute demande urgente.',
    },
    {
      question: 'Quand les applications mobiles GMH VTC seront-elles disponibles ?',
      answer:
        'Nos applications sont en cours de finalisation : une application dédiée Android et une Web App accessible instantanément sur iPhone et tous les autres appareils. Dès leur mise en ligne, les QR codes de cette page redirigeront directement vers le téléchargement et la Web App.',
    },
    {
      question: 'Les tarifs sont-ils fixés à l’avance ?',
      answer:
        'Le calculateur en ligne vous donne une estimation immédiate selon la distance et le créneau horaire. Le tarif définitif est toujours validé avec vous avant la course : aucune mauvaise surprise ni majoration cachée.',
    },
    {
      question: 'Assurez-vous les transferts vers la Gare de Rennes et les aéroports ?',
      answer:
        'Oui, nous assurons vos transferts vers et depuis la Gare de Rennes, l’aéroport de Rennes Saint-Jacques, l’aéroport Nantes Atlantique ainsi que les aéroports parisiens sur réservation préalable.',
    },
    {
      question: 'Proposez-vous des prestations pour les entreprises et événements ?',
      answer:
        'Oui, GMH VTC accompagne les professionnels (séminaires, déplacements Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire) ainsi que les particuliers pour les mariages, soirées et mises à disposition à l’heure ou à la journée.',
    },
    {
      question: 'Quel est le lien entre GMH VTC et GMH Motors ?',
      answer:
        'GMH VTC est l’entité dédiée au transport de personnes et chauffeur privé du groupe GMH Motors, centre automobile basé au 280A Rue de Fougères à Rennes.',
    },
  ],
};
