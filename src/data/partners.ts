export type PartnerSector =
  | "Compagnie d'Assurances"
  | 'Courtage en Assurances'
  | 'Gestion Santé';

export interface Partner {
  id: string;
  name: string;
  sector: PartnerSector;
  initials: string;
  accentColor: string;
  description: string;
}

export const PARTNERS: Partner[] = [
  {
    id: 'gna',
    name: 'GNA Assurances',
    sector: "Compagnie d'Assurances",
    initials: 'GNA',
    accentColor: 'bg-red-600',
    description: "Compagnie d'assurances de référence en Côte d'Ivoire.",
  },
  {
    id: 'atlas',
    name: 'ATLAS',
    sector: 'Courtage en Assurances',
    initials: 'AT',
    accentColor: 'bg-slate-800',
    description: 'Société de courtage en assurances accompagnée sur ses outils métiers.',
  },
  {
    id: 'savi',
    name: 'SAVI',
    sector: 'Courtage en Assurances',
    initials: 'SA',
    accentColor: 'bg-emerald-700',
    description: 'Société de courtage en assurances utilisatrice des solutions MENTOR.',
  },
  {
    id: 'naoura',
    name: 'NAOURA',
    sector: 'Courtage en Assurances',
    initials: 'NA',
    accentColor: 'bg-amber-600',
    description: 'Société de courtage en assurances partenaire de Risq-Informatiques.',
  },
  {
    id: 'barold',
    name: 'BAROLD',
    sector: 'Courtage en Assurances',
    initials: 'BA',
    accentColor: 'bg-indigo-700',
    description: 'Société de courtage en assurances équipée pour sa gestion quotidienne.',
  },
  {
    id: 'zenith',
    name: 'ZENITH',
    sector: 'Gestion Santé',
    initials: 'ZE',
    accentColor: 'bg-sky-700',
    description: 'Société de gestion de risque santé.',
  },
  {
    id: 'sipromed',
    name: 'SIPROMED',
    sector: 'Gestion Santé',
    initials: 'SI',
    accentColor: 'bg-teal-700',
    description: 'Société de gestion santé partenaire de la gamme Mentor Santé.',
  },
  {
    id: 'munassur',
    name: 'MUNASSUR',
    sector: 'Gestion Santé',
    initials: 'MU',
    accentColor: 'bg-violet-700',
    description: 'Société de gestion santé utilisant nos solutions dédiées.',
  },
  {
    id: 'kescars',
    name: 'KESCARS',
    sector: 'Gestion Santé',
    initials: 'KE',
    accentColor: 'bg-rose-700',
    description: 'Société de gestion santé accompagnée par nos équipes.',
  },
];
