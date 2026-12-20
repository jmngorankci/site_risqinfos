import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <span className="rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold text-brand-600">
        Erreur 404
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Page introuvable
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base">
        La page que vous recherchez a été déplacée ou n’existe plus.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à l’accueil
      </Link>
    </section>
  );
}
