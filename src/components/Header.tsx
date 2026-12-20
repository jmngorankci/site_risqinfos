'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Globe2, Mail, Menu, Phone, X } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { SAAS_PRODUCTS } from '@/data/saasProducts';
import { Logo } from './Logo';

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (href: string, exact = false) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const navLinkClass = (active: boolean) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
      active
        ? 'bg-brand-50 text-brand-600'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top contact bar */}
      <div className="hidden bg-slate-900 text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-brand-400" />
              Abidjan Plateau • Déploiement partout en Afrique (Zone CIMA / UEMOA / CEMAC)
            </span>
            <a
              href={`mailto:${COMPANY.contact.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-brand-400" />
              {COMPANY.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={COMPANY.contact.phones[0].href}
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-brand-300"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-brand-400" />
              {COMPANY.contact.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          onClick={() => setMobileOpen(false)}
        >
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          <Link href="/" className={navLinkClass(isActive('/', true))}>
            Accueil
          </Link>

          {/* SaaS Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              href="/produits"
              className={`inline-flex items-center gap-1 ${navLinkClass(isActive('/produits'))}`}
            >
              Nos solutions SaaS
              <ChevronDown className="h-4 w-4" />
            </Link>

            {dropdownOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                  {SAAS_PRODUCTS.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/produits/${product.slug}`}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition hover:bg-slate-50"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">{product.name}</p>
                        <p className="text-xs text-slate-500">{product.sector}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                        {product.startingPrice.replace(' / mois', '/m')}
                      </span>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-slate-100 pt-1">
                    <Link
                      href="/produits"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-brand-600 hover:bg-brand-50"
                    >
                      Voir tout le catalogue &amp; Sur-mesure
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/societe" className={navLinkClass(isActive('/societe'))}>
            Infogérance &amp; ESN
          </Link>

          <Link href="/partenaires" className={navLinkClass(isActive('/partenaires'))}>
            Nos partenaires
          </Link>

          <Link href="/qui-sommes-nous" className={navLinkClass(isActive('/qui-sommes-nous'))}>
            Qui sommes-nous ?
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/devis"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
          >
            Démo &amp; Devis
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 lg:hidden">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                isActive('/', true) ? 'bg-brand-50 text-brand-600' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Accueil
            </Link>

            <div className="rounded-xl bg-slate-50 p-2">
              <Link
                href="/produits"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Nos solutions SaaS
              </Link>
              <div className="mt-1 space-y-1">
                {SAAS_PRODUCTS.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/produits/${product.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium ${
                      isActive(`/produits/${product.slug}`)
                        ? 'bg-brand-50 text-brand-600'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    <span>{product.name}</span>
                    <span className="text-xs font-semibold text-brand-600">
                      {product.startingPrice.replace(' / mois', '/m')}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/societe"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                isActive('/societe') ? 'bg-brand-50 text-brand-600' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Infogérance &amp; ESN
            </Link>
            <Link
              href="/partenaires"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                isActive('/partenaires')
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Nos partenaires
            </Link>
            <Link
              href="/qui-sommes-nous"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                isActive('/qui-sommes-nous')
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Qui sommes-nous ?
            </Link>
          </nav>

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            <Link
              href="/devis"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
            >
              Demander un devis gratuit
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex flex-col gap-1.5 text-xs text-slate-500">
              <a href={COMPANY.contact.phones[0].href} className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-brand-500" />
                {COMPANY.contact.phones[0].display}
              </a>
              <a href={`mailto:${COMPANY.contact.email}`} className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-brand-500" />
                {COMPANY.contact.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
