export type SaasSector =
  | 'Assurance & Courtage'
  | 'Assurance Maladie & Santé'
  | 'Immobilier'
  | 'Pressing & Services';

export interface SaasPlan {
  id: string;
  name: string;
  badge?: string;
  recommended?: boolean;
  target: string;
  monthlyPriceLabel: string;
  annualPriceLabel: string;
  annualSavingsLabel?: string;
  setupLabel?: string;
  capacityLabel: string;
  features: string[];
}

export interface ComparisonRow {
  feature: string;
  values: string[];
}

export interface ExtraOption {
  name: string;
  price: string;
  description: string;
}

export interface DeploymentStep {
  step: string;
  duration: string;
  title: string;
  description: string;
}

export interface PainSolution {
  title: string;
  description: string;
}

export interface FeatureBlock {
  code?: string;
  title: string;
  description: string;
}

export interface PmpmTier {
  label: string;
  min: number;
  max: number | null;
  unitPrice: number;
  note: string;
}

export interface PerpetualLicenseTier {
  name: string;
  scope: string;
  acquisition: string;
  tma: string;
}

export interface SaasProduct {
  slug: string;
  shortTag: string;
  name: string;
  sector: SaasSector;
  startingPrice: string;
  startingPriceNumeric: number;
  billingNote: string;
  accentBg: string;
  tagline: string;
  shortSummary: string;
  heroSubtitle: string;
  badges: string[];
  cardHighlights: string[];
  keyMetrics: Array<{ value: string; label: string }>;
  painsSolved: PainSolution[];
  featureBlocks: FeatureBlock[];
  plans: SaasPlan[];
  annualDiscountNote: string;
  comparisonColumns: string[];
  comparisonRows: ComparisonRow[];
  extraOptionsTitle?: string;
  extraOptions?: ExtraOption[];
  deploymentTitle: string;
  deploymentSteps: DeploymentStep[];
  promoOffer: {
    badge: string;
    title: string;
    description: string;
    perks: string[];
  };
  roiHighlights?: Array<{ value: string; label: string }>;
  // Specific to MENTOR SANTÉ (3 commercial models)
  pmpmTiers?: PmpmTier[];
  perpetualTiers?: PerpetualLicenseTier[];
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
}

export const SAAS_PRODUCTS: SaasProduct[] = [
  {
    slug: 'mentor-courtage',
    shortTag: 'MCWEB',
    name: 'MENTOR COURTAGE Web V3.0',
    sector: 'Assurance & Courtage',
    startingPrice: '49 000 FCFA / mois',
    startingPriceNumeric: 49000,
    billingNote: 'HT • -17 % en annuel (2 mois offerts)',
    accentBg: 'bg-brand-600',
    tagline: 'La plateforme SaaS tout-en-un pour cabinets de courtage en assurances (CIMA / ASACI)',
    shortSummary:
      'Digitalisez votre cabinet de courtage : souscription ASACI en 5 étapes avec OCR, 14 types d’avenants, caisse, commissions, espace client et Mobile Money.',
    heroSubtitle:
      'Conçue pour les courtiers agréés CIMA en Côte d’Ivoire et partout en Afrique francophone. Émettez vos attestations digitales, gérez vos flottes et encaissez plus vite dès 72 heures.',
    badges: ['Conformité CIMA / ASACI Centurion v1.0', 'Déploiement 72h', 'Mode Simulateur intégré'],
    cardHighlights: [
      'Souscription ASACI 5 étapes + OCR CNI & Carte Grise',
      'Module complet des 14 types d’avenants Centurion',
      'Caisse, portefeuille commissions & Espace Client Mobile Money',
      '3 formules claires : Essentiel, Business & Enterprise Marque Blanche',
    ],
    keyMetrics: [
      { value: '5 étapes', label: 'Souscription ASACI + OCR' },
      { value: '14 types', label: 'Avenants Centurion intégrés' },
      { value: '72 h', label: 'Mise en production cabinet' },
      { value: '99,9 %', label: 'Disponibilité Cloud & RLS' },
    ],
    painsSolved: [
      {
        title: 'Digitalisation obligatoire ASACI / CIMA',
        description:
          'Connexion API Centurion v1.0 signée (HMAC-SHA256) pour supprimer les doubles saisies entre Excel et les portails compagnies.',
      },
      {
        title: 'Échéances & renouvellements sécurisés',
        description:
          'Alertes automatiques, suivi des impayés et relances SMS/WhatsApp pour ne plus perdre un seul renouvellement.',
      },
      {
        title: 'Gestion simplifiée des flottes & 14 avenants',
        description:
          'Renouvellement, prorogation, incorporation/retrait flotte, suspension, remise en vigueur et résiliation en quelques clics.',
      },
      {
        title: 'Encaissements Mobile Money accélérés',
        description:
          'Espace Client autonome compatible Wave, Orange Money et MTN MoMo pour réduire drastiquement les retards de paiement.',
      },
    ],
    featureBlocks: [
      {
        code: '01',
        title: 'Souscription ASACI 5 étapes & OCR',
        description:
          'Lecture automatique CNI & Carte Grise par OCR, tarification dynamique, levée d’âge, paiement et émission d’attestation digitale.',
      },
      {
        code: '02',
        title: '14 Types d’Avenants Centurion',
        description:
          'Gestion intégrale : renouvellement, prorogation, incorporation/retrait flotte, suspension, remise en vigueur, changement d’immatriculation, résiliation.',
      },
      {
        code: '03',
        title: 'Clients, Véhicules & Apporteurs',
        description:
          'Référentiels métiers, suivi des rétrocessions apporteurs, simulateur de devis, bonus/réductions et conversion directe en police.',
      },
      {
        code: '04',
        title: 'Caisse & Portefeuille Commissions',
        description:
          'Encaissements (comptant, semestriel, trimestriel), solde commissions, retraits bancaires/Wave, bordereaux et export CSV.',
      },
      {
        code: '05',
        title: 'Espace Client & Mobile Money',
        description:
          'Consultation des attestations en autonomie et règlement par Wave, Orange Money, MTN MoMo (CinetPay / PayDunya en Enterprise).',
      },
      {
        code: '06',
        title: 'Multi-Agences, Audit & SYSCOHADA',
        description:
          'Sécurité RLS isolée par agence (5 profils métiers), journal d’audit API ASACI et passerelle comptable CIMA / SYSCOHADA.',
      },
    ],
    annualDiscountNote: 'Remise -17 % en facturation annuelle (2 mois offerts)',
    plans: [
      {
        id: 'courtage-essentiel',
        name: 'ESSENTIEL',
        target: 'Courtier indépendant & petit cabinet mono-agence',
        monthlyPriceLabel: '49 000 FCFA / mois',
        annualPriceLabel: '490 000 FCFA / an',
        annualSavingsLabel: '2 mois offerts (~1 630 FCFA/jour)',
        setupLabel: 'Mise en service : 150 000 FCFA (unique)',
        capacityLabel: '1 agence • Jusqu’à 3 utilisateurs • 500 polices actives',
        features: [
          'Tableau de bord KPIs temps réel (production, encaissements, impayés)',
          'Gestion Clients, Véhicules (référentiels ASACI) & Apporteurs',
          'Simulateur de devis, tarification & conversion police',
          'Souscription ASACI 5 étapes + OCR CNI & Carte Grise',
          'Attestations digitales, échéances & export CSV Excel',
          'Support WhatsApp & e-mail (J+1)',
        ],
      },
      {
        id: 'courtage-business',
        name: 'BUSINESS',
        badge: 'Recommandée',
        recommended: true,
        target: 'Cabinet structuré, multi-agences & gestionnaires de flottes',
        monthlyPriceLabel: '125 000 FCFA / mois',
        annualPriceLabel: '1 250 000 FCFA / an',
        annualSavingsLabel: '2 mois offerts (-17 %)',
        setupLabel: 'Mise en service : 350 000 FCFA (reprise Excel + formation)',
        capacityLabel: 'Jusqu’à 3 agences • 15 utilisateurs • Polices & flottes illimitées',
        features: [
          'Tout le pack ESSENTIEL inclus + polices & flottes illimitées',
          'Module complet des 14 types d’Avenants ASACI',
          'Portefeuille Commissions ASACI & partenariats compagnies',
          'Espace Client + Paiement Mobile Money (Wave, OM, MTN MoMo)',
          'Pack 500 SMS de relance inclus / mois + reporting avancé',
          'Journal d’audit API ASACI + Support prioritaire 4h',
        ],
      },
      {
        id: 'courtage-enterprise',
        name: 'ENTERPRISE',
        badge: 'Marque Blanche',
        target: 'Grands cabinets, réseaux nationaux, grossistes & compagnies',
        monthlyPriceLabel: 'À partir de 290 000 FCFA / mois',
        annualPriceLabel: 'Sur devis annuel',
        setupLabel: 'Déploiement dédié : 750 000 FCFA',
        capacityLabel: 'Agences, utilisateurs & polices 100 % illimités',
        features: [
          'Marque blanche totale (domaine, logo, charte, quittances)',
          'Base de données dédiée & isolée (sauvegardes PITR)',
          'Connecteurs Mobile Money (CinetPay, PayDunya, Wave/OM API)',
          'Passerelle comptable CIMA / SYSCOHADA & SMS/WhatsApp Pro',
          'Accompagnement complet à l’homologation ASACI',
          'Formation sur site + SLA garanti 99,9 % + Support < 2h',
        ],
      },
    ],
    comparisonColumns: ['ESSENTIEL', 'BUSINESS ★', 'ENTERPRISE'],
    comparisonRows: [
      { feature: 'Agences / Utilisateurs inclus', values: ['1 / 3 max', '3 / 15 max', 'Illimités'] },
      { feature: 'Volume de polices actives', values: ['Jusqu’à 500', 'Illimité', 'Illimité'] },
      { feature: 'Clients, Véhicules, Apporteurs & Devis', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Souscription ASACI 5 étapes (OCR CNI & CG)', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: '14 Types d’Avenants ASACI', values: ['Option', 'Inclus', 'Inclus'] },
      { feature: 'Portefeuille Commissions & Partenariats Cies', values: ['—', 'Inclus', 'Inclus'] },
      { feature: 'Espace Client & Paiement Mobile Money', values: ['—', 'Inclus', 'Inclus + API dédiée'] },
      { feature: 'Reporting avancé & Journal d’audit ASACI', values: ['Basique', 'Complet', 'Complet + SYSCOHADA'] },
      { feature: 'Marque Blanche & Base dédiée (SLA 99,9 %)', values: ['—', '—', 'Inclus'] },
    ],
    extraOptionsTitle: 'Options & Services à la carte',
    extraOptions: [
      {
        name: 'Agence supplémentaire',
        price: '25 000 FCFA / mois',
        description: 'Extension multi-sites dans toutes vos villes et pays d’implantation.',
      },
      {
        name: 'Pack 5 utilisateurs supplémentaires',
        price: '20 000 FCFA / mois',
        description: 'Accompagne la croissance de vos équipes commerciales et caisse.',
      },
      {
        name: 'Pack Relances SMS / WhatsApp (1 000 msg)',
        price: '25 000 FCFA / pack',
        description: 'Automatisation des relances d’échéances et envois d’attestations.',
      },
      {
        name: 'Reprise & nettoyage base Excel historique',
        price: '150 000 – 400 000 FCFA',
        description: 'Démarrage sans perte de votre historique clients et polices.',
      },
      {
        name: 'Connecteur Agrégateur Mobile Money',
        price: '200 000 FCFA (setup)',
        description: 'Encaissement temps réel Wave / OM / MTN via CinetPay ou PayDunya.',
      },
      {
        name: 'Formation présentielle ou visio équipe',
        price: '150 000 FCFA / demi-journée',
        description: 'Prise en main accélérée sur 6 exercices pratiques par rôle.',
      },
    ],
    deploymentTitle: 'Votre cabinet opérationnel en 72 heures',
    deploymentSteps: [
      {
        step: '01',
        duration: 'Jour 1',
        title: 'Provisionnement & Paramétrage',
        description:
          'Création de l’espace cabinet isolé, paramétrage des agences, compagnies partenaires, taux de commissions et comptes utilisateurs.',
      },
      {
        step: '02',
        duration: 'Jour 2',
        title: 'Connexion ASACI & Reprise',
        description:
          'Activation des clés API ASACI Centurion (HMAC-SHA256), import de votre portefeuille et tests réels d’attestations et avenants.',
      },
      {
        step: '03',
        duration: 'Jour 3',
        title: 'Formation (45 min) & Go-Live',
        description:
          'Session pratique par rôle (Directeur, Courtiers, Caissiers), remise des guides et ouverture du canal support WhatsApp.',
      },
    ],
    promoOffer: {
      badge: 'Offre Promo Pilote • 10 premiers cabinets',
      title: 'Accélérez votre passage au SaaS avec nos conditions pilotes',
      description:
        'Testez l’intégralité du parcours (OCR, devis, avenants, attestations) immédiatement grâce au Mode Simulateur intégré.',
      perks: [
        'Démonstration live gratuite de 20 min avec Simulateur ASACI',
        '-50 % sur les frais de mise en service pour les 10 premiers cabinets pilotes',
        '1er mois d’abonnement offert sur tout engagement annuel (-17 % déjà inclus)',
      ],
    },
    seo: {
      title: 'MENTOR COURTAGE Web V3.0 — Logiciel SaaS Courtier Assurance CIMA / ASACI',
      description:
        'Logiciel SaaS de gestion pour courtiers en assurances en Afrique (zone CIMA / ASACI). Souscription 5 étapes OCR, 14 avenants, commissions et Mobile Money dès 49 000 FCFA/mois.',
      keywords:
        'MENTOR COURTAGE, logiciel courtier assurance Afrique, SaaS assurance CIMA, ASACI Centurion, attestation digitale, logiciel courtage FCFA, Abidjan',
    },
  },
  {
    slug: 'mentor-sante',
    shortTag: 'MSWEB',
    name: 'MENTOR SANTÉ',
    sector: 'Assurance Maladie & Santé',
    startingPrice: '250 000 FCFA / mois',
    startingPriceNumeric: 250000,
    billingNote: 'HT • SaaS, Redevance Assuré (PMPM) ou Licence Perpétuelle',
    accentBg: 'bg-emerald-600',
    tagline: 'La plateforme ERP nouvelle génération pour l’assurance maladie et le tiers-payant (CIMA / UEMOA)',
    shortSummary:
      '12 modules métiers bout-en-bout et 9 profils RBAC (Courtiers, Mutuelles, TPA, Cliniques, Pharmacies, Médecin-Conseil, Assurés) prêts à déployer en moins de 3 semaines.',
    heroSubtitle:
      'Bien plus qu’un logiciel : une infrastructure métier complète conçue pour les courtiers santé, mutuelles, gestionnaires délégués (TPA) et compagnies d’assurance partout en Afrique.',
    badges: ['12 Modules Métiers', '9 Profils RBAC Sécurisés', 'SaaS / PMPM / Licence CAPEX'],
    cardHighlights: [
      'Guichet Soins & Cliniques + Guichet Pharmacie multi-officines',
      'Pôle Médecin-Conseil (arbitrage ententes préalables) & Cartes PVC/QR',
      'Espace Assuré digital, notifications SMS & contrôle factures prestataires',
      '3 modèles économiques : Abonnement SaaS, PMPM dès 75 FCFA/assuré ou Licence',
    ],
    keyMetrics: [
      { value: '12', label: 'Modules métiers bout-en-bout' },
      { value: '9', label: 'Portails & profils RBAC' },
      { value: '< 3 sem.', label: 'Mise en production complète' },
      { value: '3 à 10×', label: 'Moins cher qu’un dev sur-mesure' },
    ],
    painsSolved: [
      {
        title: 'Coût et délais d’un développement sur-mesure',
        description:
          'Évitez 18 à 80 Millions FCFA et 6 à 9 mois de projet : MENTOR SANTÉ est immédiatement opérationnel et adapté aux règles CIMA/UEMOA.',
      },
      {
        title: 'Contrôle du tiers-payant en temps réel',
        description:
          'Vérification instantanée de l’éligibilité par QR Code, suivi des reliquats pharmacies et arbitrage ligne par ligne par le Médecin-Conseil.',
      },
      {
        title: 'Écosystème multi-acteurs cloisonné',
        description:
          '9 profils RBAC dédiés : Direction, Production, Sinistres, Médecin-Conseil, Cliniques, Pharmacies, Labos, Entreprises RH et Assurés.',
      },
      {
        title: 'Souveraineté et réversibilité totales',
        description:
          'Isolation stricte PostgreSQL (RLS), option serveur dédié ou On-Premise, 100 % propriété de vos données avec export Excel/SQL libre.',
      },
    ],
    featureBlocks: [
      {
        code: '01',
        title: 'Tarification, Barèmes & Simulateur Devis',
        description:
          'Barèmes d’âge, options, réductions groupe, cotation instantanée et conversion directe des devis en polices actives.',
      },
      {
        code: '02',
        title: 'Portefeuille, Adhérents & Primes',
        description:
          'Gestion entreprises, particuliers, ayants-droits, encaissements, échéanciers et blocage/ouverture automatique des droits.',
      },
      {
        code: '03',
        title: 'Cartes Assurés PVC & QR Code',
        description:
          'Édition personnalisée aux couleurs de votre organisation avec QR Code de vérification instantanée en clinique et pharmacie.',
      },
      {
        code: '04',
        title: 'Guichet Soins, Cliniques & Pharmacies',
        description:
          'Prises en charge consultations, examens, hospitalisations, ordonnances, multi-officines et suivi des reliquats.',
      },
      {
        code: '05',
        title: 'Pôle Médecin-Conseil & Facturation',
        description:
          'Arbitrage médical ligne par ligne des ententes préalables, contrôle des factures prestataires et bordereaux de règlement.',
      },
      {
        code: '06',
        title: 'Espace Assuré, SMS & Migration BI',
        description:
          'Suivi conso temps réel, carte virtuelle, ordonnance PDF sécurisée, notifications SMS (LeTexto) et reprise Excel (matricules + photos).',
      },
    ],
    annualDiscountNote: 'Remise -10 % sur engagement annuel (Modèle SaaS)',
    plans: [
      {
        id: 'sante-starter',
        name: 'STARTER',
        target: 'Petit courtier santé / Mutuelle PME',
        monthlyPriceLabel: '250 000 FCFA / mois',
        annualPriceLabel: '2 700 000 FCFA / an',
        annualSavingsLabel: '-10 % sur engagement annuel',
        setupLabel: 'Frais de Setup (unique) : 750 000 FCFA',
        capacityLabel: 'Jusqu’à 1 000 assurés actifs',
        features: [
          '12 modules métiers complets & 9 profils RBAC',
          'Instance dédiée sécurisée HTTPS + sauvegardes quotidiennes',
          'Charte graphique & modèles de cartes PVC + QR Code',
          'Paramétrage initial des produits/garanties',
          'Formation des administrateurs (1 à 2 jours)',
          'SMS facturés à l’usage réel (packs prépayés transparents)',
        ],
      },
      {
        id: 'sante-business',
        name: 'BUSINESS',
        badge: 'Cœur de marché',
        recommended: true,
        target: 'Courtier établi / Mutuelle moyenne',
        monthlyPriceLabel: '550 000 FCFA / mois',
        annualPriceLabel: '5 940 000 FCFA / an',
        annualSavingsLabel: '-10 % sur engagement annuel',
        setupLabel: 'Frais de Setup (unique) : 1 500 000 FCFA',
        capacityLabel: 'Jusqu’à 5 000 assurés actifs',
        features: [
          'Tout le pack STARTER inclus jusqu’à 5 000 assurés',
          'Guichets Cliniques & Pharmacies multi-officines illimités',
          'Pôle Médecin-Conseil & contrôle bordereaux prestataires',
          'Portail Entreprises Clientes (RH) & Espace Assuré digital',
          'Reprise facilitée de vos fichiers Excel/CSV',
          'Accompagnement déploiement & support dédié',
        ],
      },
      {
        id: 'sante-enterprise',
        name: 'ENTERPRISE',
        target: 'Grand courtier / Gestionnaire délégué (TPA) / Compagnie',
        monthlyPriceLabel: '1 100 000 FCFA / mois',
        annualPriceLabel: '11 880 000 FCFA / an',
        annualSavingsLabel: '-10 % sur engagement annuel',
        setupLabel: 'Frais de Setup (unique) : 3 000 000 FCFA',
        capacityLabel: 'Jusqu’à 20 000 assurés actifs',
        features: [
          'Infrastructure haute capacité avec isolation PostgreSQL RLS',
          'Migration complète (conservation anciens matricules & photos)',
          'Accompagnement embarquement réseau cliniques & pharmacies',
          'Exports BI, reporting sinistralité avancé & journaux d’audit',
          'Sauvegardes hors-site chiffrées sur 30 jours (PRA)',
          'Option Sur-Mesure multi-pays CIMA illimité dès 1,8 M FCFA/mois',
        ],
      },
    ],
    pmpmTiers: [
      { label: 'De 1 à 2 000 assurés', min: 1, max: 2000, unitPrice: 200, note: 'Plancher min. : 250 000 FCFA / mois' },
      { label: 'De 2 001 à 10 000 assurés', min: 2001, max: 10000, unitPrice: 150, note: 'Tarif dégressif appliqué' },
      { label: 'De 10 001 à 50 000 assurés', min: 10001, max: 50000, unitPrice: 100, note: 'Idéal mutuelles & grands courtiers' },
      { label: 'Au-delà de 50 000 assurés', min: 50001, max: null, unitPrice: 75, note: 'Infrastructure haute capacité dédiée' },
    ],
    perpetualTiers: [
      {
        name: 'Licence Standard',
        scope: '1 entité, jusqu’à 10 000 assurés, sans cession de code source',
        acquisition: '12 000 000 FCFA',
        tma: '2 160 000 FCFA / an (18 %)',
      },
      {
        name: 'Licence Illimitée Entreprise',
        scope: '1 entité, assurés illimités, serveur dédié (VPS ou On-Premise)',
        acquisition: '20 000 000 FCFA',
        tma: '3 600 000 FCFA / an (18 %)',
      },
      {
        name: 'Cession avec Code Source',
        scope: 'Droit d’exploitation interne + accès dépôt Git (sans droit de revente)',
        acquisition: '35 000 000 – 45 000 000 FCFA',
        tma: 'Contrat de support sur devis',
      },
    ],
    comparisonColumns: ['STARTER', 'BUSINESS ★', 'ENTERPRISE'],
    comparisonRows: [
      { feature: 'Assurés actifs inclus', values: ['≤ 1 000', '≤ 5 000', '≤ 20 000'] },
      { feature: '12 Modules Métiers & 9 Profils RBAC', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Cartes PVC & QR Code personnalisées', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Guichets Cliniques, Pharmacies & Médecin-Conseil', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Espace Assuré Digital & Portail Entreprises RH', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Frais de mise en service (Setup)', values: ['750 000 FCFA', '1 500 000 FCFA', '3 000 000 FCFA'] },
    ],
    extraOptionsTitle: 'Services & Options à la carte (Tous Modèles)',
    extraOptions: [
      {
        name: 'Migration de données historiques',
        price: '500 000 – 2 000 000 FCFA',
        description: 'Nettoyage Excel, conservation anciens matricules et import photos en masse.',
      },
      {
        name: 'Formation présentielle / distancielle',
        price: '300 000 FCFA / jour',
        description: 'Sessions dédiées : Gestionnaires, Médecin-Conseil, Cliniques & Pharmacies.',
      },
      {
        name: 'Développements & Connecteurs',
        price: '200 000 – 250 000 FCFA / j',
        description: 'Intégration comptable (Sage), paiement Mobile Money, API partenaires.',
      },
      {
        name: 'Support Prioritaire 7j/7 (SLA < 2h)',
        price: '+ 150 000 FCFA / mois',
        description: 'Assistance dédiée étendue pour les réseaux de soins fonctionnant 24h/24.',
      },
    ],
    deploymentTitle: 'Déploiement maîtrisé en moins de 3 semaines',
    deploymentSteps: [
      {
        step: '01',
        duration: 'J1 – J3',
        title: 'Cadrage & Instance',
        description:
          'Déploiement de votre espace sécurisé, intégration logo, charte graphique et modèles de cartes PVC.',
      },
      {
        step: '02',
        duration: 'J4 – J10',
        title: 'Paramétrage & Migration',
        description:
          'Configuration des barèmes/garanties, reprise de vos fichiers Excel, matricules et photos d’adhérents.',
      },
      {
        step: '03',
        duration: 'J11 – J15',
        title: 'Formation Pilote',
        description:
          'Formation pratique des gestionnaires, du Médecin-Conseil et des prestataires pilotes (cliniques/pharmacies).',
      },
      {
        step: '04',
        duration: 'J16+',
        title: 'Lancement & Suivi',
        description:
          'Ouverture du tiers-payant en temps réel, activation des alertes SMS et support dédié continu.',
      },
    ],
    promoOffer: {
      badge: 'Offre Spéciale Pionnier • 3 premiers clients',
      title: 'Devenez partenaire pionnier MENTOR SANTÉ',
      description:
        'Bénéficiez de conditions privilégiées pour les 3 premiers courtiers, mutuelles ou gestionnaires signataires :',
      perks: [
        '-30 % immédiats sur les frais de mise en service (Setup)',
        'OU 2 mois d’abonnement offerts sur tout engagement annuel',
        'Démonstration live (30 min) + audit rapide et devis comparatif SaaS vs Licence sous 48h',
      ],
    },
    seo: {
      title: 'MENTOR SANTÉ — Plateforme ERP SaaS Assurance Maladie & Tiers-Payant Afrique',
      description:
        'ERP SaaS santé complet (12 modules, 9 profils RBAC) pour courtiers, mutuelles, TPA et compagnies d’assurance en Afrique (CIMA/UEMOA). Abonnement SaaS, PMPM ou Licence perpétuelle.',
      keywords:
        'MENTOR SANTE, logiciel assurance maladie Afrique, ERP tiers-payant CIMA, gestion mutuelle santé, logiciel TPA Afrique, PMPM FCFA',
    },
  },
  {
    slug: 'mentor-immo',
    shortTag: 'MIMMO',
    name: 'MENTOR IMMO',
    sector: 'Immobilier',
    startingPrice: '29 000 FCFA / mois',
    startingPriceNumeric: 29000,
    billingNote: 'HT • Essai gratuit 14 jours • 2 mois offerts en annuel',
    accentBg: 'bg-indigo-600',
    tagline: 'La plateforme digitale tout-en-un de gestion immobilière (Location, Ventes & Portail Locataire)',
    shortSummary:
      'Centralisez baux, encaissements Mobile Money, quittances officielles QR Code anti-fraude, bordereaux propriétaires, travaux et ventes notariales dans un seul outil Cloud.',
    heroSubtitle:
      'Conçue pour les agences immobilières, cabinets de gestion, promoteurs, SCI et propriétaires bailleurs en Afrique. Opérationnelle en 48h à 4 jours sans aucune installation.',
    badges: ['Quittances A4 + QR Anti-Fraude', 'Portail Locataire (+Tél & PIN)', 'Essai gratuit 14 jours'],
    cardHighlights: [
      '3 espaces unifiés : Cabinet (12 modules), Portail Locataire & Propriétaires',
      'Encaissements Mobile Money (Wave, OM, MTN, Moov), Virement & Espèces',
      'Bordereaux de reversement automatisés, Travaux & imputations',
      'Module Ventes, Acquéreurs, Notaires & Coffre-fort documents (ACD, baux)',
    ],
    keyMetrics: [
      { value: '12', label: 'Modules gestion & ventes' },
      { value: '+15–20 h', label: 'Gagnées par mois / cabinet' },
      { value: '-40 %', label: 'De retards de loyers' },
      { value: '14 jours', label: 'Essai gratuit sans engagement' },
    ],
    painsSolved: [
      {
        title: 'Fin des fichiers Excel & erreurs de calcul',
        description:
          'Calcul automatique des commissions (8 %, 10 %, 12 % ou sur-mesure), cautions et bordereaux de reversement mensuels.',
      },
      {
        title: 'Détection temps réel des impayés',
        description:
          'Visualisez immédiatement les loyers en retard et les paiements Mobile Money en attente de validation.',
      },
      {
        title: 'Zéro fraude sur les quittances & reçus',
        description:
          'Numérotation séquentielle (REC-AAAA-XXXX), QR Code unique de vérification anti-fraude et montant en toutes lettres.',
      },
      {
        title: 'Location & Vente enfin réunies',
        description:
          'Pilotez aussi vos biens à vendre, acquéreurs, études notariales, échéanciers d’acomptes et justificatifs (ACD, compromis).',
      },
    ],
    featureBlocks: [
      {
        code: '01',
        title: 'Parc Immobilier, Propriétaires & Baux',
        description:
          'Fiches biens détaillées (photos, commune/quartier, location/vente/mixte), contrats de bail, cautions et taux de commission personnalisables.',
      },
      {
        code: '02',
        title: 'Encaissements Multi-Canaux & Validation',
        description:
          'Wave, Orange Money, MTN MoMo, Moov Money, Virement, Chèque et Espèces avec workflow En attente → Validé / Rejeté.',
      },
      {
        code: '03',
        title: 'Quittances Officielles A4 + QR Code',
        description:
          'Génération instantanée dès validation, QR Code anti-fraude, impression A4 professionnelle ou export PDF pour le locataire.',
      },
      {
        code: '04',
        title: 'Bordereaux & Reversements Propriétaires',
        description:
          'Déduction automatique des commissions et travaux à charge bailleur, respect du mode de versement (RIB ou Mobile Money).',
      },
      {
        code: '05',
        title: 'Portail Locataire & Travaux',
        description:
          'Connexion simple par téléphone & code PIN : déclaration de paiement, téléchargement de quittances et suivi des travaux imputés.',
      },
      {
        code: '06',
        title: 'Ventes, Acquéreurs, Notaires & Coffre-fort',
        description:
          'Suivi de la vente (Initiée → Compromis → Acte final), encaissements échelonnés et archivage sécurisé des ACD, baux et CNI.',
      },
    ],
    annualDiscountNote: '2 mois offerts en abonnement annuel (-17 %) + Onboarding offert',
    plans: [
      {
        id: 'immo-essentiel',
        name: 'ESSENTIEL',
        target: 'Propriétaires bailleurs & jeunes agences',
        monthlyPriceLabel: '29 000 FCFA / mois',
        annualPriceLabel: '290 000 FCFA / an',
        annualSavingsLabel: '2 mois offerts (-17 %)',
        setupLabel: 'Onboarding offert en annuel (50 000 FCFA en mensuel)',
        capacityLabel: 'Jusqu’à 25 biens • 2 utilisateurs',
        features: [
          'Parc immobilier, propriétaires & contrats de bail',
          'Encaissements (Mobile Money, Virement, Espèces)',
          'Quittances officielles A4 avec QR Code anti-fraude',
          'Calcul commissions & bordereaux de reversement',
          'Alertes impayés & paiements en attente',
          'Support WhatsApp & E-mail (48h ouvrées)',
        ],
      },
      {
        id: 'immo-pro',
        name: 'PRO AGENCE',
        badge: 'Recommandée',
        recommended: true,
        target: 'Agences immobilières & cabinets établis',
        monthlyPriceLabel: '69 000 FCFA / mois',
        annualPriceLabel: '690 000 FCFA / an',
        annualSavingsLabel: '2 mois offerts (-17 %)',
        setupLabel: 'Onboarding offert en annuel (50 000 FCFA en mensuel)',
        capacityLabel: 'Jusqu’à 120 biens • 8 utilisateurs',
        features: [
          'Tout le pack ESSENTIEL inclus',
          'Portail Locataire autonome (Téléphone & Code PIN)',
          'Module Travaux, Réparations & Imputations comptables',
          'Module Ventes, Acquéreurs & Études Notariales',
          'Coffre-fort Documents Justificatifs (ACD, baux, CNI)',
          'Rapports avancés, statistiques & Support prioritaire 24h',
        ],
      },
      {
        id: 'immo-entreprise',
        name: 'ENTREPRISE',
        badge: 'Illimité & Marque Blanche',
        target: 'Grands cabinets, promoteurs immobiliers & SCI',
        monthlyPriceLabel: '149 000 FCFA / mois',
        annualPriceLabel: '1 490 000 FCFA / an',
        annualSavingsLabel: '2 mois offerts (-17 %)',
        setupLabel: 'Reprise Excel & formation incluses',
        capacityLabel: 'Biens & utilisateurs ILLIMITÉS',
        features: [
          'Tout le pack PRO AGENCE inclus sans limite de biens',
          'Marque blanche (votre logo, en-têtes & nom de domaine)',
          'Reprise & import Excel de votre parc existant',
          'Formation équipe sur site (Abidjan) ou visioconférence',
          'Multi-agences & exports comptables dédiés',
          'Account Manager dédié & Support prioritaire 7j/7',
        ],
      },
    ],
    comparisonColumns: ['ESSENTIEL', 'PRO AGENCE ★', 'ENTREPRISE'],
    comparisonRows: [
      { feature: 'Biens en gestion', values: ['≤ 25 biens', '≤ 120 biens', 'Illimité'] },
      { feature: 'Utilisateurs & Rôles (RBAC)', values: ['2 utilisateurs', '8 utilisateurs', 'Illimité'] },
      { feature: 'Parc, Baux, Quittances QR & Reversements', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Portail Locataire autonome (Tél / PIN)', values: ['—', 'Inclus', 'Inclus'] },
      { feature: 'Travaux, réparations & imputations loyer', values: ['—', 'Inclus', 'Inclus'] },
      { feature: 'Ventes immobilières, Acquéreurs & Notaires', values: ['—', 'Inclus', 'Inclus'] },
      { feature: 'Coffre-fort Documents (ACD, baux)', values: ['—', 'Inclus', 'Inclus'] },
      { feature: 'Marque blanche (Logo & Domaine)', values: ['—', 'Option', 'Inclus'] },
      { feature: 'Support WhatsApp & Formation', values: ['48h ouvrées', 'Prioritaire 24h', 'Dédié 7j/7 + Site'] },
    ],
    roiHighlights: [
      { value: '1 380 FCFA', label: 'Coût réel / bien / mois pour 50 biens (PRO)' },
      { value: '+15 à 20 h', label: 'Temps administratif économisé chaque mois' },
      { value: '-40 %', label: 'Réduction moyenne des retards de loyers' },
      { value: '1er mois', label: 'Rentabilisé dès moins d’un tiers d’une commission' },
    ],
    deploymentTitle: 'Votre cabinet digitalisé en moins d’une semaine',
    deploymentSteps: [
      {
        step: '01',
        duration: 'Jour 1',
        title: 'Démo & Choix de Formule',
        description:
          'Présentation personnalisée de 30 min, validation de vos besoins et activation de votre espace Cloud.',
      },
      {
        step: '02',
        duration: 'Jour 2',
        title: 'Paramétrage & Import',
        description:
          'Configuration de votre cabinet (logo, taux de commission, types de biens) et import de votre parc existant.',
      },
      {
        step: '03',
        duration: 'Jour 3',
        title: 'Formation Express (2h)',
        description:
          'Prise en main rapide de vos gestionnaires (en présentiel à Abidjan ou en visioconférence partout en Afrique).',
      },
      {
        step: '04',
        duration: 'Jour 4+',
        title: 'Lancement & Support',
        description:
          'Émission de vos premières quittances QR Code et accompagnement continu par WhatsApp et téléphone.',
      },
    ],
    promoOffer: {
      badge: 'Offre Découverte • Sans engagement',
      title: '14 jours d’essai gratuit + Onboarding offert en annuel',
      description:
        'Testez MENTOR IMMO avec vos propres biens et locataires avant de vous engager, et profitez de 2 mois offerts sur l’abonnement annuel.',
      perks: [
        '14 jours d’essai gratuit complet sans carte bancaire',
        'Frais d’onboarding (50 000 FCFA) 100 % offerts en abonnement annuel',
        '2 mois offerts (-17 %) en facturation annuelle',
      ],
    },
    seo: {
      title: 'MENTOR IMMO — Logiciel SaaS de Gestion Immobilière en Afrique (FCFA)',
      description:
        'Plateforme SaaS tout-en-un pour agences immobilières et bailleurs en Afrique : gestion locative, quittances QR anti-fraude, portail locataire, Mobile Money, travaux et ventes dès 29 000 FCFA/mois.',
      keywords:
        'MENTOR IMMO, logiciel gestion immobilière Afrique, SaaS immobilier FCFA, quittance loyer QR Code, gestion locative Abidjan, logiciel agence immobilière',
    },
  },
  {
    slug: 'mypressing',
    shortTag: 'PRESSING',
    name: 'MyPressing SaaS',
    sector: 'Pressing & Services',
    startingPrice: '15 000 FCFA / mois',
    startingPriceNumeric: 15000,
    billingNote: 'Essai gratuit 14 jours • 2 mois offerts en annuel',
    accentBg: 'bg-sky-600',
    tagline: 'La solution SaaS Offline-First pour digitaliser les pressings, blanchisseries et réseaux multi-agences',
    shortSummary:
      'Guichet tactile, tickets thermiques 80mm avec QR Code, fonctionnement 100 % Hors-Ligne (PWA), relances WhatsApp 1-Click à 0 FCFA et caisse Mobile Money.',
    heroSubtitle:
      'Pensée pour les réalités terrain en Afrique : continue d’encaisser et d’imprimer même sans internet, supprime les carnets papier et sécurise votre caisse dès 500 FCFA/jour.',
    badges: ['100 % Hors-Ligne (PWA)', 'Relances WhatsApp 0 FCFA', 'Tickets Thermiques 80mm + QR'],
    cardHighlights: [
      'Guichet tactile en 20 sec + Atelier Kanban 4 colonnes + Express +50 %',
      'Résilient aux coupures internet (PWA Offline-First + synchro auto)',
      'Relances clients WhatsApp 1-Click à 0 FCFA (zéro coût SMS)',
      'Caisse FCFA + Wave/OM/MoMo + Kits imprimante 80mm & tablette disponibles',
    ],
    keyMetrics: [
      { value: '20 sec', label: 'Pour enregistrer un dépôt' },
      { value: '0 FCFA', label: 'Coût des relances WhatsApp' },
      { value: '100 %', label: 'Fonctionnel hors-ligne (PWA)' },
      { value: '500 FCFA', label: 'Par jour (Formule Starter)' },
    ],
    painsSolved: [
      {
        title: 'Fin des carnets papier & pertes de vêtements',
        description:
          'Tickets thermiques 80mm propres avec QR Code de suivi en ligne pour éliminer les litiges sur bazins, costumes et robes.',
      },
      {
        title: 'Zéro fuite de caisse à distance',
        description:
          'Rôles stricts (Gérant / Caissier / Atelier) : vos caissiers encaissent sans voir votre chiffre d’affaires global ni modifier vos prix.',
      },
      {
        title: 'Zéro blocage lors des coupures 4G / Fibre',
        description:
          'Grâce au mode PWA Offline-First, la caisse et l’impression continuent sans internet et se synchronisent automatiquement au retour réseau.',
      },
      {
        title: 'Zéro abonnement SMS coûteux',
        description:
          'Relancez vos clients dès que leur linge est prêt via WhatsApp en 1 clic (message pré-rempli avec référence et reste à payer) à 0 FCFA.',
      },
    ],
    featureBlocks: [
      {
        code: '01',
        title: 'Guichet Tactile & Service Express',
        description:
          'Prise de commande rapide par catégories (Hauts, Bas, Bazin, Costumes, pièces spéciales), acomptes 0/50/100 % et tarif Express +50 %.',
      },
      {
        code: '02',
        title: 'Atelier Kanban 4 Colonnes',
        description:
          'Suivi visuel de chaque lot de linge (À traiter → En cours → Prêt → Retiré) pour éviter le stock dormant et les oublis.',
      },
      {
        code: '03',
        title: 'Tickets Thermiques 80mm & QR Suivi',
        description:
          'Impression USB/Bluetooth avec QR Code renvoyant vers la page de suivi client /suivi/[id] personnalisée à votre marque.',
      },
      {
        code: '04',
        title: 'Caisse FCFA & Paiements Mobiles',
        description:
          'Calculateur tactile de monnaie en coupures FCFA (1 000 à 10 000) et suivi Espèces, Wave, Orange Money et MTN MoMo.',
      },
      {
        code: '05',
        title: 'Mode Hors-Ligne PWA & WhatsApp 1-Click',
        description:
          'File de synchronisation locale automatique et modèles de messages WhatsApp personnalisables sans aucune API SMS payante.',
      },
      {
        code: '06',
        title: 'Marque Blanche & Multi-Agences',
        description:
          'Bascule 1-clic entre agences, provisioning d’un nouveau point de dépôt en 30 secondes et tableau de bord consolidé Direction.',
      },
    ],
    annualDiscountNote: '2 mois offerts en abonnement annuel • -10 % au trimestre',
    plans: [
      {
        id: 'pressing-starter',
        name: 'STARTER',
        target: 'Pressing de quartier indépendant (15 à 40 tickets/jour)',
        monthlyPriceLabel: '15 000 FCFA / mois',
        annualPriceLabel: '150 000 FCFA / an',
        annualSavingsLabel: 'Soit 500 FCFA/jour • 2 mois offerts',
        setupLabel: 'Essai gratuit 14 jours sans engagement',
        capacityLabel: '1 établissement • Jusqu’à 2 comptes (Gérant + Caissier)',
        features: [
          'Guichet tactile & catalogue standard (commandes illimitées)',
          'Atelier Kanban 4 colonnes + Service Express 24h (+50 %)',
          'Caisse FCFA (calculateur monnaie + Espèces, Wave, OM, MoMo)',
          'Tickets thermiques 80mm + QR Code de suivi',
          'Mode Hors-Ligne (PWA Offline-First)',
          'Relance client WhatsApp 1-Click à 0 FCFA',
        ],
      },
      {
        id: 'pressing-pro',
        name: 'PRO',
        badge: 'La plus populaire',
        recommended: true,
        target: 'Pressing moderne & haut de gamme (3 à 5 employés)',
        monthlyPriceLabel: '25 000 FCFA / mois',
        annualPriceLabel: '250 000 FCFA / an',
        annualSavingsLabel: '2 mois offerts + Mise en route offerte',
        setupLabel: 'Mise en route 25 000 FCFA (offerte en annuel)',
        capacityLabel: '1 établissement • Jusqu’à 5 comptes avec rôles stricts (RBAC)',
        features: [
          'Tout le pack STARTER inclus',
          'Marque Blanche complète (votre logo & vos couleurs)',
          'Tickets 80mm & page de suivi client /suivi brandés',
          'Permissions strictes (Gérant / Caissier / Atelier)',
          'Articles sur-mesure (tapis, rideaux, robes) & Express configurable',
          'Modèles WhatsApp éditables + Support prioritaire 7j/7',
        ],
      },
      {
        id: 'pressing-entreprise',
        name: 'ENTREPRISE',
        badge: 'Multi-Agences',
        target: 'Chaînes de pressings, franchises, hôtels & blanchisseries B2B',
        monthlyPriceLabel: '50 000 FCFA / mois',
        annualPriceLabel: '500 000 FCFA / an',
        annualSavingsLabel: '2 agences incluses (+15 000 FCFA/agence supp.)',
        setupLabel: 'Formation équipes sur site (Abidjan) ou visio incluse',
        capacityLabel: '2 agences incluses • Utilisateurs & rôles illimités',
        features: [
          'Tout le pack PRO inclus en multi-sites',
          'Bascule Multi-Agences 1-clic & isolation stricte des données',
          'Provisioning d’une nouvelle agence en 30 secondes',
          'Tableau de bord consolidé Direction & rapports multi-sites',
          'Webhooks notifications automatisées dès statut « Prêt »',
          'Account Manager dédié & SLA garanti',
        ],
      },
    ],
    comparisonColumns: ['STARTER', 'PRO ★', 'ENTREPRISE'],
    comparisonRows: [
      { feature: 'Établissements / Agences inclus', values: ['1 agence', '1 agence', '2 (+15k/ag.)'] },
      { feature: 'Utilisateurs & Rôles (Gérant, Caissier, Atelier)', values: ['2 max', '5 max (RBAC)', 'Illimité'] },
      { feature: 'Guichet Tactile, Kanban & Caisse FCFA/MoMo', values: ['Inclus', 'Inclus', 'Inclus + Consolidé'] },
      { feature: 'Mode Hors-Ligne PWA & Synchro auto', values: ['Inclus', 'Inclus', 'Inclus'] },
      { feature: 'Tickets Thermiques 80mm & QR Code', values: ['Standard', 'Logo + Marque', 'Personnalisé / site'] },
      { feature: 'Marque Blanche (Logo, Couleurs, /suivi)', values: ['—', 'Complet', 'Multi-marques'] },
      { feature: 'Relance WhatsApp 1-Click (0 FCFA)', values: ['Standard', 'Éditables', 'Éditables + Webhooks'] },
      { feature: 'Console Direction Multi-Pressings', values: ['—', '—', 'Inclus'] },
      { feature: 'Support & Accompagnement', values: ['WhatsApp', 'Prioritaire 7j/7', 'Dédié + Site'] },
    ],
    extraOptionsTitle: 'Packs Mise en Route & Matériel POS Clé en Main',
    extraOptions: [
      {
        name: 'Pack Mise en Route Digitale',
        price: '25 000 FCFA (unique)',
        description:
          'Paramétrage complet, saisie de votre grille tarifaire, logo, test impression et formation équipe (2h). Offert en annuel.',
      },
      {
        name: 'Kit Imprimante Thermique 80mm',
        price: '65 000 FCFA (achat)',
        description:
          'Imprimante thermique USB/Bluetooth 80mm pré-configurée pour les tickets QR MyPressing + 10 rouleaux papier.',
      },
      {
        name: 'Pack Guichet Complet Clé en Main',
        price: '165 000 FCFA (achat)',
        description:
          'Tablette Android 10" + support comptoir + imprimante thermique 80mm Bluetooth + installation PWA.',
      },
    ],
    deploymentTitle: 'Démarrez votre guichet digital dès aujourd’hui',
    deploymentSteps: [
      {
        step: '01',
        duration: '30 min',
        title: 'Activation & Essai 14 jours',
        description:
          'Création immédiate de votre espace pressing avec votre grille tarifaire et votre logo.',
      },
      {
        step: '02',
        duration: '1 heure',
        title: 'Installation PWA & Imprimante 80mm',
        description:
          'Installation sur tablette/PC (fonctionnement hors-ligne inclus) et test des tickets thermiques QR Code.',
      },
      {
        step: '03',
        duration: '2 heures',
        title: 'Formation Équipe & Lancement',
        description:
          'Prise en main rapide au guichet et en atelier, et premier envoi de relance WhatsApp en 1 clic.',
      },
    ],
    promoOffer: {
      badge: 'Offre Pilote • Essai Gratuit 14 Jours',
      title: 'Testez MyPressing gratuitement pendant 14 jours sans engagement',
      description:
        'Un seul vêtement non égaré ou deux relances clients par mois amortissent déjà votre abonnement.',
      perks: [
        '14 jours d’essai gratuit complet sur toutes les fonctionnalités',
        'Frais de mise en route (25 000 FCFA) 100 % offerts en abonnement annuel',
        '2 mois offerts en annuel ou -10 % au trimestre • Parrainage : 1 mois offert par confrère converti',
      ],
    },
    seo: {
      title: 'MyPressing SaaS — Logiciel de Gestion de Pressing & Blanchisserie Afrique (PWA)',
      description:
        'Logiciel SaaS de gestion pour pressings et blanchisseries en Afrique dès 15 000 FCFA/mois : guichet tactile, tickets 80mm QR, mode hors-ligne PWA, WhatsApp 0 FCFA et Mobile Money.',
      keywords:
        'MyPressing, logiciel pressing Afrique, logiciel blanchisserie FCFA, caisse pressing hors-ligne, ticket thermique 80mm QR, pressing Abidjan',
    },
  },
];

export function getSaasProductBySlug(slug: string): SaasProduct | undefined {
  return SAAS_PRODUCTS.find((p) => p.slug === slug);
}
