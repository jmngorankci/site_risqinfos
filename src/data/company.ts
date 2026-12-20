export const COMPANY = {
  name: 'Risq-Informatiques',
  shortName: 'Risq-Info',
  siteUrl: 'https://risq-informatiques.ci',
  tagline:
    'Éditeur panafricain de solutions SaaS métiers : Assurance, Santé, Immobilier, Pressing & Infogérance',
  foundedYear: 2005,
  experienceSince: 2000,
  address: {
    city: 'ABIDJAN - Plateau',
    street: 'Rue du Commerce, Immeuble Boriga, 1er Étage',
    country: "Côte d'Ivoire",
    region: 'Afrique francophone • Zone CIMA / UEMOA / CEMAC',
    full: "ABIDJAN - Plateau, Rue du Commerce, Immeuble Boriga 1er Étage, Côte d'Ivoire",
    coordinates: {
      lat: 5.3204,
      lng: -4.0161,
    },
  },
  contact: {
    email: 'risqinformatiques@gmail.com',
    phones: [
      { display: '+225 01 03 98 84 42', href: 'tel:+2250103988442' },
      { display: '+225 07 58 66 98 43', href: 'tel:+2250758669843' },
    ],
    whatsappNumber: '2250103988442',
    hours: 'Du lundi au vendredi, de 9h00 à 12h00 et de 14h00 à 17h00 (GMT)',
  },
  stats: [
    { value: '20+', label: "Années d'expertise métier en Afrique" },
    { value: '4', label: 'Solutions SaaS prêtes à déployer' },
    { value: '14+', label: 'Pays zone CIMA / UEMOA / CEMAC visés' },
    { value: '99,9%', label: 'Disponibilité Cloud & Infogérance' },
  ],
  paymentMethods: [
    'Wave',
    'Orange Money',
    'MTN MoMo',
    'Moov Money',
    'Virement bancaire (UEMOA / CEMAC / International)',
    'Chèque entreprise',
  ],
} as const;
