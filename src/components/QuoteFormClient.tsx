'use client';

import { type FormEvent, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { SAAS_PRODUCTS } from '@/data/saasProducts';

const PRODUCT_OPTIONS = [
  ...SAAS_PRODUCTS.map((p) => p.name),
  'Développement Sur Mesure',
  'Infogérance informatique',
  'Autre demande',
];

const REQUEST_TYPES = [
  { id: 'devis', label: 'Demande de devis' },
  { id: 'demo', label: 'Démonstration live (20–30 min)' },
  { id: 'pilote', label: 'Offre Promo Pilote / Essai gratuit 14 jours' },
];

const AFRICAN_COUNTRIES = [
  "Côte d'Ivoire",
  'Sénégal',
  'Bénin',
  'Togo',
  'Burkina Faso',
  'Mali',
  'Niger',
  'Guinée',
  'Cameroun',
  'Gabon',
  'Congo',
  'RD Congo',
  'Tchad',
  'Centrafrique',
  'Guinée Équatoriale',
  'Madagascar',
  'Maroc',
  'Tunisie',
  'Autre pays africain / International',
];

interface FormState {
  lastName: string;
  firstName: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  requestType: string;
  product: string;
  plan: string;
  billing: string;
  subject: string;
  message: string;
  website: string;
}

export function QuoteFormClient() {
  const searchParams = useSearchParams();
  const paramProduct = searchParams.get('produit') || '';
  const paramPlan = searchParams.get('formule') || '';
  const paramBilling = searchParams.get('facturation') || 'Mensuel';
  const paramType = searchParams.get('type') || 'devis';

  const matchedProduct =
    PRODUCT_OPTIONS.find((p) => p.toLowerCase() === paramProduct.toLowerCase()) ||
    PRODUCT_OPTIONS[0];

  const matchedType =
    REQUEST_TYPES.find((t) => t.id === paramType)?.label || REQUEST_TYPES[0].label;

  const [form, setForm] = useState<FormState>({
    lastName: '',
    firstName: '',
    company: '',
    country: "Côte d'Ivoire",
    email: '',
    phone: '',
    requestType: matchedType,
    product: matchedProduct,
    plan: paramPlan,
    billing: paramBilling,
    subject: paramProduct
      ? `${matchedType} — ${paramProduct}${paramPlan ? ` (${paramPlan})` : ''}`
      : '',
    message: '',
    website: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fallback?: boolean;
      };

      if (response.ok && data.ok) {
        setStatus('success');
        setFeedback(
          data.message ||
            'Votre demande a bien été transmise. Notre équipe commerciale vous répond sous 24h ouvrées.'
        );
        setForm({
          lastName: '',
          firstName: '',
          company: '',
          country: "Côte d'Ivoire",
          email: '',
          phone: '',
          requestType: REQUEST_TYPES[0].label,
          product: PRODUCT_OPTIONS[0],
          plan: '',
          billing: 'Mensuel',
          subject: '',
          message: '',
          website: '',
        });
        return;
      }

      if (data.fallback) {
        setStatus('fallback');
        setFeedback(
          data.message ||
            'Le serveur SMTP n’est pas encore configuré dans .env.local. Vous pouvez envoyer votre demande pré-remplie par e-mail ci-dessous.'
        );
        return;
      }

      setStatus('error');
      setFeedback(data.message || 'Une erreur est survenue lors de l’envoi.');
    } catch {
      setStatus('fallback');
      setFeedback(
        'Impossible de joindre le serveur d’envoi. Utilisez le bouton e-mail pré-rempli ci-dessous pour nous transmettre votre demande immédiatement.'
      );
    }
  }

  const mailtoHref = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
    form.subject || `${form.requestType} — ${form.product}`
  )}&body=${encodeURIComponent(
    `Type de demande : ${form.requestType}\nNom : ${form.firstName} ${form.lastName}\nSociété : ${form.company}\nPays : ${form.country}\nTéléphone : ${form.phone}\nSolution : ${form.product}\nFormule : ${form.plan || 'À définir'} (${form.billing})\n\nMessage :\n${form.message}`
  )}`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-extrabold text-slate-900">Parlez-nous de votre projet</h2>
      <p className="mt-2 text-sm text-slate-600">
        Réponse rapide sous 24h ouvrées. Démonstration en présentiel (Abidjan) ou en visioconférence
        partout en Afrique.
      </p>

      {status === 'success' && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{feedback}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{feedback}</p>
        </div>
      )}

      {status === 'fallback' && (
        <div className="mt-6 space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p>{feedback}</p>
          </div>
          <div className="pl-8">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Mail className="h-3.5 w-3.5" />
              Ouvrir dans mon client e-mail
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div>
          <label className="block text-sm font-medium text-slate-700">Type de demande *</label>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {REQUEST_TYPES.map((type) => {
              const active = form.requestType === type.label;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setForm({ ...form, requestType: type.label })}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    active
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-slate-700">
              Nom *
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="Ex. Kouassi"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-slate-700">
              Prénom *
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              placeholder="Ex. Jean-Marc"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Adresse e-mail *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="nom@entreprise.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
              Téléphone / WhatsApp *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+225 / +221 / +237 ..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-slate-700">
              Société / Cabinet / Pressing
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="Nom de votre structure"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-slate-700">
              Pays *
            </label>
            <select
              id="country"
              name="country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            >
              {AFRICAN_COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="product" className="block text-sm font-medium text-slate-700">
              Solution SaaS *
            </label>
            <select
              id="product"
              name="product"
              value={form.product}
              onChange={(e) => setForm({ ...form, product: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            >
              {PRODUCT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="plan" className="block text-sm font-medium text-slate-700">
              Formule souhaitée
            </label>
            <input
              id="plan"
              name="plan"
              type="text"
              value={form.plan}
              onChange={(e) => setForm({ ...form, plan: e.target.value })}
              placeholder="Ex. BUSINESS, PRO, PMPM..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label htmlFor="billing" className="block text-sm font-medium text-slate-700">
              Facturation
            </label>
            <select
              id="billing"
              name="billing"
              value={form.billing}
              onChange={(e) => setForm({ ...form, billing: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            >
              <option value="Mensuel">Mensuel</option>
              <option value="Annuel (remisé)">Annuel (remisé)</option>
              <option value="Licence Perpétuelle">Licence Perpétuelle</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
            Sujet *
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Ex. Demande de démonstration MENTOR IMMO"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700">
            Description de votre besoin *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Précisez le nombre d'utilisateurs, d'agences, de biens ou d'assurés..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {status === 'submitting' ? 'Envoi en cours...' : 'Envoyer ma demande'}
        </button>
      </form>
    </div>
  );
}
