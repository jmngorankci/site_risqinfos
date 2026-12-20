import type { Metadata } from 'next';
import { Activity, CheckCircle2, Headphones, Server, Shield } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { TrustedBy } from '@/components/TrustedBy';
import { QuoteCTA } from '@/components/QuoteCTA';
import { INFOGERANCE_BENEFITS, INFOGERANCE_SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Notre Société & Infogérance Informatique en Afrique',
  description:
    'Risq-Informatiques est une ESN spécialisée dans la conception de logiciels métiers, la sécurité informatique, l’interconnexion de sites et l’infogérance en Côte d’Ivoire et en Afrique.',
  alternates: { canonical: '/societe' },
};

const SERVICE_ICONS = [Server, Activity, Headphones, Shield];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        title="Notre société & Infogérance"
        subtitle="Société de services et d’ingénierie informatique (ESN) accompagnant les entreprises dans la conception logicielle, le web, la sécurité et l’infogérance."
        breadcrumb="Notre société"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Présentation
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              Risq-Informatiques, votre partenaire technologique
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Risq-Informatiques est une société de services et d’ingénierie informatique exerçant
              dans quatre domaines complémentaires :
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'L’édition de logiciels SaaS métiers (assurances, santé, immobilier, pressing)',
                'La conception de sites internet dynamiques et d’applications web sur mesure',
                "La vente de matériel et fournitures informatiques, la sécurité informatique et l'interconnexion des sites distants",
                'L’infogérance et l’administration de systèmes d’information',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700">
              Notre savoir-faire repose sur un bureau d’études dédié, nos compétences terrain et un
              personnel expérimenté et motivé. Quel que soit votre projet,{' '}
              <strong>Risq-Informatiques</strong> vous accompagne, identifie l’ensemble de vos
              besoins et vous propose des solutions personnalisées.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">
                Notre engagement
              </p>
              <h3 className="mt-2 text-2xl font-bold">Disponibilité, proximité et performance</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Nos équipes d’ingénieurs interviennent à distance partout en Afrique comme sur site
                à Abidjan pour exploiter efficacement votre système d’information et garantir la
                continuité de vos activités.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="font-display text-2xl font-extrabold text-brand-400">~100%</p>
                  <p className="mt-1 text-xs text-slate-300">Disponibilité annuelle visée</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="font-display text-2xl font-extrabold text-brand-400">2000+</p>
                  <p className="mt-1 text-xs text-slate-300">Développement métier continu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Pôle Infrastructure &amp; SI
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              L’infogérance informatique
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              L’infogérance consiste à déléguer tout ou partie de la gestion, de l’exploitation, de
              l’optimisation et de la sécurisation de votre système d’information à un prestataire
              expert, sur site ou à distance.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">Pour quelles entreprises ?</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Toutes les entreprises, quelle que soit leur taille, qui souhaitent optimiser leurs
                ressources internes, se recentrer sur leur cœur de métier et s’appuyer sur un
                prestataire expert avec la meilleure qualité de service possible.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Pourquoi confier votre SI à Risq-Informatiques ?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Faire appel à nos ingénieurs vous permet de réduire vos dépenses d’infrastructure,
                de maintenir votre système d’information à jour et sécurisé, et de concentrer vos
                équipes sur les activités à forte valeur ajoutée.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {INFOGERANCE_BENEFITS.map((benefit, index) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 font-display text-sm font-bold text-brand-600">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="text-xl font-bold text-slate-900">
              Nos prestations d’infogérance et d’administration
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {INFOGERANCE_SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-brand-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-base font-bold text-slate-900">{service.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <TrustedBy />
      <QuoteCTA />
    </>
  );
}
