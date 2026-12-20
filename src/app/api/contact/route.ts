import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { COMPANY } from '@/data/company';

interface ContactPayload {
  lastName?: string;
  firstName?: string;
  company?: string;
  country?: string;
  email?: string;
  phone?: string;
  requestType?: string;
  product?: string;
  plan?: string;
  billing?: string;
  subject?: string;
  message?: string;
  website?: string;
}

const cleanLine = (value: unknown, maxLen = 200): string =>
  String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot anti-spam
    if (body.website && body.website.trim() !== '') {
      return NextResponse.json({ ok: true, message: 'Merci pour votre message.' });
    }

    const lastName = cleanLine(body.lastName, 100);
    const firstName = cleanLine(body.firstName, 100);
    const company = cleanLine(body.company, 150);
    const country = cleanLine(body.country || "Côte d'Ivoire", 100);
    const email = cleanLine(body.email, 150);
    const phone = cleanLine(body.phone, 60);
    const requestType = cleanLine(body.requestType || 'Demande de devis', 100);
    const product = cleanLine(body.product || 'Demande générale', 120);
    const plan = cleanLine(body.plan || 'Non précisée', 100);
    const billing = cleanLine(body.billing || 'Mensuel', 60);
    const subject = cleanLine(body.subject || `${requestType} — ${product}`, 160);
    const message = String(body.message ?? '').trim().slice(0, 5000);

    if (!lastName || !firstName) {
      return NextResponse.json(
        { ok: false, message: 'Veuillez renseigner votre nom et votre prénom.' },
        { status: 422 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, message: 'Veuillez saisir une adresse e-mail valide.' },
        { status: 422 }
      );
    }

    if (!message) {
      return NextResponse.json(
        { ok: false, message: 'Veuillez décrire votre besoin dans le message.' },
        { status: 422 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || COMPANY.contact.email;

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          fallback: true,
          message:
            'L’envoi SMTP n’est pas encore configuré (.env.local). Utilisez le lien e-mail pré-rempli ci-dessous pour envoyer votre demande immédiatement.',
        },
        { status: 503 }
      );
    }

    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE !== 'false' && port === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const textContent = [
      'Nouvelle demande reçue depuis le site Risq-Informatiques :',
      '----------------------------------------------------------',
      `Type        : ${requestType}`,
      `Nom complet : ${firstName} ${lastName}`,
      `Société     : ${company || 'Non renseignée'}`,
      `Pays        : ${country}`,
      `E-mail      : ${email}`,
      `Téléphone   : ${phone}`,
      `Solution    : ${product}`,
      `Formule     : ${plan} (${billing})`,
      `Sujet       : ${subject}`,
      '',
      'Message :',
      message,
    ].join('\n');

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Site Risq-Informatiques <${smtpUser}>`,
      to: recipient,
      replyTo: email,
      subject: `[Site SaaS] ${subject}`,
      text: textContent,
    });

    return NextResponse.json({
      ok: true,
      message: `Merci ${firstName}, votre demande a bien été envoyée à notre équipe commerciale.`,
    });
  } catch (error) {
    console.error('[POST /api/contact] Error:', error);
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message:
          'Une erreur est survenue lors de l’envoi via SMTP. Vous pouvez nous écrire directement via le bouton ci-dessous.',
      },
      { status: 500 }
    );
  }
}
