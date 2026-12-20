import Link from 'next/link';
import { Clock, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { SAAS_PRODUCTS } from '@/data/saasProducts';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-slate-400">
              Éditeur panafricain de solutions SaaS métiers (Assurance, Santé, Immobilier, Pressing)
              et prestataire d’infogérance informatique depuis plus de 20 ans.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-300">
              <Globe2 className="h-3.5 w-3.5" />
              {COMPANY.address.region}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-brand-400">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/produits" className="transition hover:text-brand-400">
                  Catalogue SaaS &amp; Tarifs FCFA
                </Link>
              </li>
              <li>
                <Link href="/societe" className="transition hover:text-brand-400">
                  Infogérance &amp; ESN
                </Link>
              </li>
              <li>
                <Link href="/partenaires" className="transition hover:text-brand-400">
                  Nos partenaires
                </Link>
              </li>
              <li>
                <Link href="/qui-sommes-nous" className="transition hover:text-brand-400">
                  Qui sommes-nous ?
                </Link>
              </li>
              <li>
                <Link href="/devis" className="transition hover:text-brand-400">
                  Demander une démo / un devis
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Nos solutions SaaS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {SAAS_PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/produits/${product.slug}`}
                    className="transition hover:text-brand-400"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/produits#sur-mesure" className="transition hover:text-brand-400">
                  Développement Sur Mesure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Siège &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  {COMPANY.address.city},<br />
                  {COMPANY.address.street}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <div className="flex flex-col gap-1">
                  {COMPANY.contact.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="transition hover:text-white"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="transition hover:text-white"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {COMPANY.name}. Tous droits réservés. Commercialisé dans toute l’Afrique.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="transition hover:text-slate-300">
              Mentions légales &amp; Confidentialité
            </Link>
            <Link href="/devis" className="transition hover:text-slate-300">
              Support &amp; Devis
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
