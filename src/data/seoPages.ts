export interface SeoPageConfig {
  slug: string;
  path: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  badge: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  duration: string;
  priceFrom: string;
  distance: string;
  highlights: string[];
  sections: {
    title: string;
    content: string;
  }[];
  pageFaq: {
    question: string;
    answer: string;
  }[];
  relatedSlugs: string[];
}

export const SEO_PAGES: SeoPageConfig[] = [
  {
    slug: 'aeroport-rennes',
    path: '/aeroport-rennes/',
    navLabel: 'Aéroport Rennes',
    metaTitle: 'VTC Aéroport Rennes Saint-Jacques (RNS) | Chauffeur Privé 7j/7 - GMH VTC',
    metaDescription:
      'Transfert VTC vers et depuis l’aéroport de Rennes Saint-Jacques (RNS). Chauffeur privé ponctuel 7j/7, suivi de vol, tarif annoncé à l’avance. Réservez sur gmhmotors.fr/vtc.',
    keywords:
      'VTC aéroport Rennes, chauffeur privé aéroport Rennes Saint-Jacques, transfert RNS, navette aéroport Rennes, taxi alternatif aéroport Rennes',
    badge: 'Transfert Aéroport RNS',
    h1: 'VTC Aéroport de',
    h1Highlight: 'Rennes Saint-Jacques',
    intro:
      'Rejoignez l’aéroport de Rennes-Bretagne (RNS) ou rentrez chez vous sans stress. Votre chauffeur privé GMH VTC assure une prise en charge ponctuelle 7j/7 avec suivi de vol et tarif clair.',
    duration: '15–20 min depuis le centre',
    priceFrom: 'Dès 25 €',
    distance: '~9 km',
    highlights: [
      'Suivi de votre horaire de vol en temps réel',
      'Accueil personnalisé à la sortie du terminal',
      'Disponible tôt le matin et tard le soir (7j/7)',
      'Berline confortable, Wi-Fi & chargeurs à bord',
    ],
    sections: [
      {
        title: 'Départ & arrivée à l’aéroport de Rennes-Bretagne',
        content:
          'Que vous partiez en déplacement professionnel ou en vacances, GMH VTC vous dépose directement devant le terminal de l’aéroport Rennes Saint-Jacques (RNS). Au retour, nous adaptons la prise en charge en cas de retard de vol.',
      },
      {
        title: 'Desserte de toute la métropole rennaise',
        content:
          'Nous assurons les transferts entre l’aéroport et le centre-ville de Rennes, la Gare TGV, Cesson-Sévigné, Atalante Beaulieu, Saint-Grégoire, Chantepie, Bruz, Pacé et l’ensemble de l’Ille-et-Vilaine.',
      },
    ],
    pageFaq: [
      {
        question: 'Combien coûte un VTC entre le centre de Rennes et l’aéroport Saint-Jacques ?',
        answer:
          'Le tarif démarre à partir de 25 € selon le lieu exact de prise en charge, le créneau horaire et la gamme de véhicule. Le prix est toujours validé à l’avance sur gmhmotors.fr/vtc.',
      },
      {
        question: 'Que se passe-t-il si mon vol a du retard ?',
        answer:
          'En nous indiquant votre numéro de vol lors de la réservation, nous suivons l’heure d’arrivée réelle afin d’adapter votre prise en charge sereinement.',
      },
    ],
    relatedSlugs: ['gare-de-rennes', 'nantes-atlantique', 'vtc-entreprise-rennes'],
  },
  {
    slug: 'gare-de-rennes',
    path: '/gare-de-rennes/',
    navLabel: 'Gare de Rennes',
    metaTitle: 'VTC Gare de Rennes TGV | Chauffeur Privé & Transfert Hôtels - GMH VTC',
    metaDescription:
      'Chauffeur privé VTC à la Gare de Rennes (TGV). Transferts rapides vers hôtels, Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire et toute la Bretagne. Réservation en ligne 7j/7.',
    keywords:
      'VTC gare de Rennes, chauffeur privé gare Rennes TGV, transfert gare Rennes hôtel, alternative taxi gare de Rennes, VTC Atalante Beaulieu',
    badge: 'Transfert Gare TGV',
    h1: 'Chauffeur privé',
    h1Highlight: 'Gare de Rennes',
    intro:
      'Évitez l’attente en sortie de quai : votre chauffeur GMH VTC vous attend à l’arrivée de votre TGV pour vous conduire vers votre hôtel, votre entreprise ou votre domicile à Rennes et en Bretagne.',
    duration: '10–20 min vers la métropole',
    priceFrom: 'Dès 20 €',
    distance: 'Rennes & 35',
    highlights: [
      'Prise en charge fluide au sortir du TGV (Accès Nord ou Sud)',
      'Idéal pour vos correspondances vers Atalante Beaulieu & Cesson',
      'Réservation rapide et paiement en ligne sécurisé',
      'Facturation claire adaptée aux voyageurs professionnels',
    ],
    sections: [
      {
        title: 'Connexions directes vers les pôles d’affaires et hôtels',
        content:
          'Depuis la Gare de Rennes, rejoignez rapidement le centre historique, le Couvent des Jacobins, le technopôle Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire ou Chantepie à bord d’une berline tout confort.',
      },
      {
        title: 'Départs vers la côte et l’Ille-et-Vilaine',
        content:
          'Nous assurons également les liaisons longue distance au départ de la Gare TGV de Rennes vers Saint-Malo, Dinard, Cancale, Fougères, Vitré ou Redon.',
      },
    ],
    pageFaq: [
      {
        question: 'Où retrouve-t-on le chauffeur à la Gare de Rennes ?',
        answer:
          'Le point de rendez-vous précis (Accès Nord ou Accès Sud selon votre sortie) vous est confirmé avant l’arrivée de votre train.',
      },
      {
        question: 'Puis-je réserver un VTC pour un train très tôt le matin ?',
        answer:
          'Oui, GMH VTC intervient 7j/7 sur réservation préalable, y compris pour les premiers départs et les derniers arrivées TGV.',
      },
    ],
    relatedSlugs: ['aeroport-rennes', 'vtc-entreprise-rennes', 'saint-malo'],
  },
  {
    slug: 'saint-malo',
    path: '/saint-malo/',
    navLabel: 'Rennes ↔ Saint-Malo',
    metaTitle: 'VTC Rennes Saint-Malo & Côte d’Émeraude | Chauffeur Privé - GMH VTC',
    metaDescription:
      'Trajet VTC confortable entre Rennes et Saint-Malo (Intra-Muros, Gare, Port), Dinard et Cancale. Chauffeur privé longue distance 7j/7 avec tarif fixe annoncé à l’avance.',
    keywords:
      'VTC Rennes Saint-Malo, chauffeur privé Saint-Malo, transfert Rennes Dinard, VTC Côte d’Émeraude, navette Rennes Saint-Malo',
    badge: 'Longue distance Bretagne',
    h1: 'VTC Rennes ↔',
    h1Highlight: 'Saint-Malo & Côte d’Émeraude',
    intro:
      'Voyagez en toute sérénité entre Rennes (ville, gare TGV ou aéroport) et Saint-Malo, Dinard ou Cancale. Confort haut de gamme, espace bagages généreux et tarif connu avant le départ.',
    duration: '55–65 min',
    priceFrom: 'Sur devis',
    distance: '~70 km',
    highlights: [
      'Dépose directe Intra-Muros, Gare maritime ou hôtel',
      'Desserte de Dinard, Cancale, Dinan et Saint-Lunaire',
      'Idéal familles, touristes et séminaires (Berline ou Van)',
      'Wi-Fi, bouteilles d’eau & conduite souple',
    ],
    sections: [
      {
        title: 'Du centre de Rennes ou de la gare jusqu’à la mer',
        content:
          'GMH VTC réalise vos trajets directs porte-à-porte sans correspondance entre Rennes et toute la Côte d’Émeraude. Profitez d’un véhicule spacieux pour vos valises et d’une conduite reposante.',
      },
      {
        title: 'Événements, mariages et week-ends sur mesure',
        content:
          'Nous proposons aussi la mise à disposition avec chauffeur à la demi-journée ou à la journée pour vos déplacements touristiques, mariages et réceptions autour de Saint-Malo et du Mont-Saint-Michel.',
      },
    ],
    pageFaq: [
      {
        question: 'Combien de temps dure le trajet VTC entre Rennes et Saint-Malo ?',
        answer:
          'Comptez environ 55 à 65 minutes selon la circulation et votre adresse précise de départ ou d’arrivée.',
      },
      {
        question: 'Proposez-vous un aller-retour sur la même journée ?',
        answer:
          'Oui, vous pouvez réserver un aller simple ou un aller-retour (ou une mise à disposition) directement sur gmhmotors.fr/vtc.',
      },
    ],
    relatedSlugs: ['aeroport-rennes', 'gare-de-rennes', 'nantes-atlantique'],
  },
  {
    slug: 'nantes-atlantique',
    path: '/nantes-atlantique/',
    navLabel: 'Rennes ↔ Nantes',
    metaTitle: 'VTC Rennes → Aéroport Nantes Atlantique (NTE) | Transfert Privé - GMH VTC',
    metaDescription:
      'Transfert privé VTC entre Rennes et l’aéroport Nantes Atlantique (NTE) ou Nantes centre. Chauffeur longue distance ponctuel 7j/7, tarif clair. Réservez sur gmhmotors.fr/vtc.',
    keywords:
      'VTC Rennes Nantes Atlantique, transfert Rennes aéroport Nantes, chauffeur privé Rennes Nantes, navette privée Rennes NTE',
    badge: 'Transfert Longue Distance',
    h1: 'VTC Rennes ↔',
    h1Highlight: 'Aéroport Nantes Atlantique',
    intro:
      'Rejoignez votre vol à Nantes Atlantique (NTE) ou revenez à Rennes sans la fatigue de la route ni les frais de parking. Votre chauffeur privé vous prend en charge à domicile à l’heure exacte.',
    duration: '1h15–1h30',
    priceFrom: 'Sur devis',
    distance: '~115 km',
    highlights: [
      'Départ à votre domicile ou bureau à Rennes & métropole',
      'Alternative sereine à la voiture et aux parkings aéroport',
      'Suivi d’horaire et trajet direct jusqu’au terminal NTE',
      'Berline Exécutive ou Van sur demande pour les groupes',
    ],
    sections: [
      {
        title: 'La solution la plus confortable pour vos vols au départ de Nantes',
        content:
          'Plus besoin de chercher une place de parking ou d’enchaîner train et navette : GMH VTC assure un transfert direct porte-à-porte entre Rennes et l’aéroport Nantes Atlantique (NTE), de jour comme de nuit.',
      },
      {
        title: 'Voyages d’affaires & trajets vers Nantes centre',
        content:
          'Nous assurons également vos déplacements professionnels vers le quartier d’affaires de Nantes, la gare de Nantes et les zones industrielles de Loire-Atlantique.',
      },
    ],
    pageFaq: [
      {
        question: 'Quel délai prévoir entre Rennes et l’aéroport Nantes Atlantique ?',
        answer:
          'Nous conseillons généralement de prévoir 1h15 à 1h30 de trajet, plus une marge aux heures de pointe autour du périphérique nantais.',
      },
      {
        question: 'Peut-on réserver pour plusieurs passagers avec de grandes valises ?',
        answer:
          'Oui, notre offre Van (jusqu’à 7 passagers sur demande) est parfaitement adaptée aux familles et groupes avec bagages volumineux.',
      },
    ],
    relatedSlugs: ['aeroport-rennes', 'saint-malo', 'vtc-entreprise-rennes'],
  },
  {
    slug: 'vtc-entreprise-rennes',
    path: '/vtc-entreprise-rennes/',
    navLabel: 'VTC Entreprise',
    metaTitle: 'Chauffeur Privé Entreprise à Rennes | Déplacements Pro & Séminaires - GMH VTC',
    metaDescription:
      'Service VTC dédié aux entreprises à Rennes : Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire, Chantepie. Transferts VIP, séminaires, mise à disposition 7j/7.',
    keywords:
      'VTC entreprise Rennes, chauffeur privé affaires Rennes, VTC Atalante Beaulieu, VTC Cesson-Sévigné, VTC Saint-Grégoire, transport séminaire Rennes',
    badge: 'Offre Professionnelle',
    h1: 'Chauffeur privé',
    h1Highlight: 'Entreprise à Rennes',
    intro:
      'Offrez à vos équipes, dirigeants et clients VIP un transport ponctuel, discret et irréprochable sur Rennes, Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire et toute la Bretagne.',
    duration: 'Mise à disposition & trajets',
    priceFrom: 'Sur devis / forfait',
    distance: 'Rennes & Grand Ouest',
    highlights: [
      'Accueil VIP gare TGV & aéroports Rennes / Nantes',
      'Travaillez sereinement à bord (Wi-Fi & chargeurs)',
      'Mise à disposition à l’heure ou à la journée',
      'Réservation centralisée & facturation claire',
    ],
    sections: [
      {
        title: 'Présence sur tous les pôles économiques rennais',
        content:
          'GMH VTC accompagne au quotidien les entreprises situées à Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire, Chantepie, Bruz (Ker Lann) et au centre-ville de Rennes (Couvent des Jacobins).',
      },
      {
        title: 'Séminaires, congrès & déplacements réguliers',
        content:
          'Nous organisons vos navettes sur mesure entre hôtels, lieux de séminaire, gares et aéroports avec une grande réactivité et des véhicules toujours impeccables.',
      },
    ],
    pageFaq: [
      {
        question: 'Proposez-vous des réservations récurrentes pour les sociétés ?',
        answer:
          'Oui, contactez-nous au 07 65 25 55 75 ou par e-mail (contact@gmhmotors.fr) pour mettre en place vos déplacements réguliers et recevoir un devis adapté.',
      },
      {
        question: 'Le Wi-Fi et les chargeurs sont-ils disponibles à bord ?',
        answer:
          'Oui, nos véhicules sont équipés pour vous permettre de rester connecté et productif pendant vos déplacements professionnels.',
      },
    ],
    relatedSlugs: ['gare-de-rennes', 'aeroport-rennes', 'nantes-atlantique'],
  },
];

export function getSeoPageByPath(pathname: string): SeoPageConfig | undefined {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return SEO_PAGES.find((p) => `/${p.slug}` === normalized);
}
