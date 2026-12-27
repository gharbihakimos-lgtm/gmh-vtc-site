import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const pages = [
  {
    slug: 'aeroport-rennes',
    title: 'VTC Aéroport Rennes Saint-Jacques (RNS) | Chauffeur Privé 7j/7 - GMH VTC',
    description:
      'Transfert VTC vers et depuis l’aéroport de Rennes Saint-Jacques (RNS). Chauffeur privé ponctuel 7j/7, suivi de vol, tarif annoncé à l’avance. Réservez sur gmhmotors.fr/vtc.',
    keywords:
      'VTC aéroport Rennes, chauffeur privé aéroport Rennes Saint-Jacques, transfert RNS, navette aéroport Rennes, taxi alternatif aéroport Rennes',
    serviceName: 'Transfert VTC Aéroport Rennes Saint-Jacques',
    faq: [
      {
        q: 'Combien coûte un VTC entre le centre de Rennes et l’aéroport Saint-Jacques ?',
        a: 'Le tarif démarre à partir de 25 € selon le lieu exact de prise en charge, le créneau horaire et la gamme de véhicule. Le prix est toujours validé à l’avance sur gmhmotors.fr/vtc.',
      },
      {
        q: 'Que se passe-t-il si mon vol a du retard ?',
        a: 'En nous indiquant votre numéro de vol lors de la réservation, nous suivons l’heure d’arrivée réelle afin d’adapter votre prise en charge sereinement.',
      },
    ],
  },
  {
    slug: 'gare-de-rennes',
    title: 'VTC Gare de Rennes TGV | Chauffeur Privé & Transfert Hôtels - GMH VTC',
    description:
      'Chauffeur privé VTC à la Gare de Rennes (TGV). Transferts rapides vers hôtels, Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire et toute la Bretagne. Réservation en ligne 7j/7.',
    keywords:
      'VTC gare de Rennes, chauffeur privé gare Rennes TGV, transfert gare Rennes hôtel, alternative taxi gare de Rennes, VTC Atalante Beaulieu',
    serviceName: 'Transfert VTC Gare de Rennes TGV',
    faq: [
      {
        q: 'Où retrouve-t-on le chauffeur à la Gare de Rennes ?',
        a: 'Le point de rendez-vous précis (Accès Nord ou Accès Sud selon votre sortie) vous est confirmé avant l’arrivée de votre train.',
      },
      {
        q: 'Puis-je réserver un VTC pour un train très tôt le matin ?',
        a: 'Oui, GMH VTC intervient 7j/7 sur réservation préalable, y compris pour les premiers départs et les derniers arrivées TGV.',
      },
    ],
  },
  {
    slug: 'saint-malo',
    title: 'VTC Rennes Saint-Malo & Côte d’Émeraude | Chauffeur Privé - GMH VTC',
    description:
      'Trajet VTC confortable entre Rennes et Saint-Malo (Intra-Muros, Gare, Port), Dinard et Cancale. Chauffeur privé longue distance 7j/7 avec tarif fixe annoncé à l’avance.',
    keywords:
      'VTC Rennes Saint-Malo, chauffeur privé Saint-Malo, transfert Rennes Dinard, VTC Côte d’Émeraude, navette Rennes Saint-Malo',
    serviceName: 'VTC Rennes Saint-Malo & Côte d’Émeraude',
    faq: [
      {
        q: 'Combien de temps dure le trajet VTC entre Rennes et Saint-Malo ?',
        a: 'Comptez environ 55 à 65 minutes selon la circulation et votre adresse précise de départ ou d’arrivée.',
      },
      {
        q: 'Proposez-vous un aller-retour sur la même journée ?',
        a: 'Oui, vous pouvez réserver un aller simple ou un aller-retour (ou une mise à disposition) directement sur gmhmotors.fr/vtc.',
      },
    ],
  },
  {
    slug: 'nantes-atlantique',
    title: 'VTC Rennes → Aéroport Nantes Atlantique (NTE) | Transfert Privé - GMH VTC',
    description:
      'Transfert privé VTC entre Rennes et l’aéroport Nantes Atlantique (NTE) ou Nantes centre. Chauffeur longue distance ponctuel 7j/7, tarif clair. Réservez sur gmhmotors.fr/vtc.',
    keywords:
      'VTC Rennes Nantes Atlantique, transfert Rennes aéroport Nantes, chauffeur privé Rennes Nantes, navette privée Rennes NTE',
    serviceName: 'Transfert VTC Rennes – Aéroport Nantes Atlantique',
    faq: [
      {
        q: 'Quel délai prévoir entre Rennes et l’aéroport Nantes Atlantique ?',
        a: 'Nous conseillons généralement de prévoir 1h15 à 1h30 de trajet, plus une marge aux heures de pointe autour du périphérique nantais.',
      },
      {
        q: 'Peut-on réserver pour plusieurs passagers avec de grandes valises ?',
        a: 'Oui, notre offre Van (jusqu’à 7 passagers sur demande) est parfaitement adaptée aux familles et groupes avec bagages volumineux.',
      },
    ],
  },
  {
    slug: 'vtc-entreprise-rennes',
    title: 'Chauffeur Privé Entreprise à Rennes | Déplacements Pro & Séminaires - GMH VTC',
    description:
      'Service VTC dédié aux entreprises à Rennes : Atalante Beaulieu, Cesson-Sévigné, Saint-Grégoire, Chantepie. Transferts VIP, séminaires, mise à disposition 7j/7.',
    keywords:
      'VTC entreprise Rennes, chauffeur privé affaires Rennes, VTC Atalante Beaulieu, VTC Cesson-Sévigné, VTC Saint-Grégoire, transport séminaire Rennes',
    serviceName: 'Chauffeur Privé Entreprise à Rennes',
    faq: [
      {
        q: 'Proposez-vous des réservations récurrentes pour les sociétés ?',
        a: 'Oui, contactez-nous au 07 65 25 55 75 ou par e-mail (contact@gmhmotors.fr) pour mettre en place vos déplacements réguliers et recevoir un devis adapté.',
      },
      {
        q: 'Le Wi-Fi et les chargeurs sont-ils disponibles à bord ?',
        a: 'Oui, nos véhicules sont équipés pour vous permettre de rester connecté et productif pendant vos déplacements professionnels.',
      },
    ],
  },
];

const esc = (str) =>
  str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const page of pages) {
  const canonical = `https://gmhvtc.fr/${page.slug}/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.serviceName,
        url: canonical,
        provider: {
          '@type': 'TaxiService',
          name: 'GMH VTC',
          url: 'https://gmhvtc.fr/',
          telephone: '+33765255575',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '280A Rue de Fougères',
            addressLocality: 'Rennes',
            postalCode: '35700',
            addressCountry: 'FR',
          },
        },
        areaServed: 'Rennes et Bretagne',
        description: page.description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://gmhvtc.fr/' },
          { '@type': 'ListItem', position: 2, name: page.serviceName, item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  let html = templateHtml
    .replace(/<title>.*?<\/title>/s, `<title>${esc(page.title)}</title>`)
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${esc(page.description)}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="keywords" content="${esc(page.keywords)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${esc(page.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${esc(page.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:title" content="${esc(page.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:description" content="${esc(page.description)}" />`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    );

  const outDir = path.join(distDir, page.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`Generated SEO page: dist/${page.slug}/index.html`);
}
