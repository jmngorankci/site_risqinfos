# Risq-Informatiques — Site Officiel Next.js (v3)

Plateforme officielle **Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4** de **Risq-Informatiques** (siège à Abidjan – Plateau, déploiement panafricain).

## Solutions SaaS présentées

- **MENTOR COURTAGE Web V3.0** (`/produits/mentor-courtage`) — Assurance & Courtage CIMA / ASACI
- **MENTOR SANTÉ** (`/produits/mentor-sante`) — ERP Assurance Maladie & Tiers-Payant (SaaS, PMPM avec simulateur, Licence CAPEX)
- **MENTOR IMMO** (`/produits/mentor-immo`) — Gestion Immobilière, Quittances QR, Portail Locataire & Ventes
- **MyPressing SaaS** (`/produits/mypressing`) — Gestion de Pressings & Blanchisseries (Mode Hors-Ligne PWA & WhatsApp 0 FCFA)

## Configuration de l'envoi d'e-mails (`/api/contact`)

Copiez `.env.example` en `.env.local` et renseignez vos paramètres SMTP :

```env
CONTACT_RECIPIENT_EMAIL=risqinformatiques@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=risqinformatiques@gmail.com
SMTP_PASS=votre_mot_de_passe_application
SMTP_FROM="Site Risq-Informatiques <risqinformatiques@gmail.com>"
```

## Commandes

```bash
npm install
npm run dev     # Serveur de développement (http://localhost:3000)
npm run build   # Build de production Next.js (SSG + API Routes)
npm run start   # Serveur de production
```
