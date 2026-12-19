/**
 * Notification utilities — Google App Password SMTP.
 * No Resend dependency. All notifications sent via nodemailer SMTP.
 */
import nodemailer from 'nodemailer';
import { createSMTPTransporter, MAIL_FROM } from '@/lib/email/smtpTransport';

// SMTP transporter — created once at module load.
const transporter = createSMTPTransporter();

/** From header used for all outgoing mail (display name: info@aaagf.sg). */
const FROM_EMAIL = MAIL_FROM;

/**
 * Send a simple notification email via Google SMTP.
 * Returns quickly; failures are logged but never block the critical path.
 */
export async function sendFounderAlert({ name, phone, email, country }: {
  name: string;
  phone: string;
  email: string;
  country: string;
}) {
  // No-op if Google SMTP not configured — the founder alert is a nice-to-have,
  // not a business-critical path. If you want it active, ensure
  // GOOGLE_EMAIL and GOOGLE_APP_PASSWORD are set in .env.local.
  if (!process.env.GOOGLE_EMAIL || !process.env.GOOGLE_APP_PASSWORD) {
    console.warn('[chat] Founder alert skipped — Google SMTP not configured.');
    return;
  }

  const html = `
    <div style="font-family: Arial, sans-serif;">
      <p><strong>New founder contact:</strong></p>
      <p>Name: ${name}</p>
      <p>Phone: ${phone}</p>
      <p>Email: ${email}</p>
      <p>Country: ${country}</p>
    </div>
  `;

  const text = `New founder contact:\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nCountry: ${country}`;

  try {
    await transporter.sendMail({
      from: FROM_EMAIL,
      // The alert must reach the FOUNDER, not the visitor.
      to: process.env.GOOGLE_TO_EMAIL || 'info@aaagf.sg',
      // Replying from the inbox reaches the visitor directly.
      replyTo: email,
      subject: 'Founder contact — AAA Global Foods',
      html,
      text,
    });
  } catch (err) {
    console.error('[chat] Founder alert email failed:', err);
  }
}