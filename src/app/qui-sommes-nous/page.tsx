import type { Metadata } from 'next';
import { Award, Clock, Code2, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { AbidjanMap } from '@/components/AbidjanMap';
import { TrustedBy } from '@/components/TrustedBy';
import { QuoteCTA } from '@/components/QuoteCTA';
import { COMPANY } from '@/data/company';

export const metadata: Metadata = {
  title: 'Qui sommes-nous ? — Expertise Logicielle depuis 2000',
  description:
    'Découvrez l’histoire de Risq-Informatiques depuis 2000/2005, nos bureaux à Abidjan-Plateau (Immeuble Boriga) et notre expertise SaaS & PC SOFT pour toute l’Afrique.',
  alternates: { canonical: '/qui-sommes-nous' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Qui sommes-nous ?"
        subtitle="Plus de vingt ans d’expérience dans le développement de logiciels métiers et la gestion de systèmes d’information pour les entreprises africaines."
        breadcrumb="Qui sommes-nous ?"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Notre histoire
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                La société Risq-Informatiques
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Forte de l’expérience qu’elle conforte depuis <strong>2005</strong>, d’abord dans le
                domaine de l’assurance et du développement spécifique sur des technologies
                éprouvées, ainsi que de sa faculté à choisir et s’adapter,{' '}
                <strong>Risq-Informatiques</strong> s’impose sur le marché de la conception de
                logiciels pour les compagnies et courtiers d’assurances, les gestionnaires santé,
                l’immobilier et les services.
              </p>
              <p>
                Dès <strong>2000</strong>, l’équipe s’engage naturellement dans le développement de
                logiciels métiers ainsi que d’applications spécifiques, aujourd’hui enrichies par
                des architectures <strong>Cloud SaaS modernes</strong> (Web, Mobile Money, PWA
                hors-ligne et API réglementaires CIMA/ASACI).
              </p>
              <p>
                Aujourd’hui, <strong>Risq-Informatiques</strong> commercialise ses solutions dans
                tous les pays d’Afrique, sans jamais sacrifier la spécificité métier sans laquelle
                la notion de meilleur service ne saurait exister.
              </p>
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <Award className="h-6 w-6 text-brand-500" />
                <h3 className="mt-3 text-base font-bold text-slate-900">Expertise métier</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Connaissance approfondie des réalités terrain africaines : CIMA/ASACI, tiers-payant
                  santé, gestion locative, caisse FCFA et Mobile Money.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <Code2 className="h-6 w-6 text-brand-500" />
                <h3 className="mt-3 text-base font-bold text-slate-900">Cloud SaaS &amp; Sur-mesure</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Plateformes web haute disponibilité, applications PWA résilientes et développements
                  spécifiques évolutifs.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Coordonnées &amp; Accueil</h3>
              <p className="mt-1 text-sm text-slate-500">
                Rencontrez nos équipes ou contactez notre service commercial et support technique.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Siège social</p>
                    <p className="text-slate-600">
                      {COMPANY.address.city}, {COMPANY.address.street}
                      <br />
                      {COMPANY.address.country}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Horaires d’accueil téléphonique</p>
                    <p className="text-slate-600">{COMPANY.contact.hours}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Téléphone / WhatsApp</p>
                    <div className="mt-1 flex flex-col gap-1">
                      {COMPANY.contact.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="font-medium text-brand-600 hover:underline"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Commercial &amp; Support technique</p>
                    <a
                      href={`mailto:${COMPANY.contact.email}`}
                      className="font-medium text-brand-600 hover:underline"
                    >
                      {COMPANY.contact.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
          <AbidjanMap />
        </div>
      </section>

      <TrustedBy />
      <QuoteCTA />
    </>
  );
}
