import { Globe2, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { COMPANY } from '../data/company';

const PILLARS = [
  {
    icon: Globe2,
    title: 'Déploiement Panafricain',
    description:
      'Basés à Abidjan, nous déployons et formons vos équipes en présentiel ou en visioconférence partout en Afrique (Côte d’Ivoire, Sénégal, Bénin, Togo, Cameroun, Gabon, Mali, Burkina Faso…).',
  },
  {
    icon: Smartphone,
    title: 'Paiements Locaux & Internationaux',
    description:
      'Facturation transparente en FCFA (XOF/XAF) payable par Wave, Orange Money, MTN MoMo, Moov Money, virement bancaire UEMOA/CEMAC ou chèque entreprise.',
  },
  {
    icon: ShieldCheck,
    title: 'Conformité CIMA, ASACI & SYSCOHADA',
    description:
      'Architectures cloud sécurisées (isolation RLS, sauvegardes quotidiennes) alignées sur les standards réglementaires africains et la souveraineté de vos données.',
  },
  {
    icon: Zap,
    title: 'Opérationnel en quelques jours',
    description:
      'Zéro serveur à acheter : mise en production en 48h à 72h (Courtage, Immo, Pressing) ou moins de 3 semaines (ERP Santé), avec support réactif par WhatsApp.',
  },
];

export function AfricaTrustBand() {
  return (
    <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Conçu en Afrique, pour toute l’Afrique
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Des solutions SaaS pensées pour les réalités terrain du continent
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Tarifs transparents en FCFA, compatibilité Mobile Money, résilience hors-ligne et
            accompagnement humain de proximité.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Accepted payment methods */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-xs text-slate-600">
          <span className="font-semibold text-slate-900">Moyens de règlement acceptés :</span>
          {COMPANY.paymentMethods.map((method) => (
            <span
              key={method}
              className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 ring-1 ring-slate-200"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
