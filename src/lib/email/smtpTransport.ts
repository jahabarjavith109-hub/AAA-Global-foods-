import nodemailer from 'nodemailer';

/**
 * From header shown to recipients: the display name is info@aaagf.sg
 * (what people see in the From column). The envelope sender stays the
 * authenticated Gmail account — Gmail SMTP rewrites any other address.
 */
export const MAIL_FROM = `"info@aaagf.sg" <${(process.env.GOOGLE_EMAIL || 'aaa.foods.sg@gmail.com').trim()}>`;

/**
 * Reply-To address. Gmail SMTP forces the real From address to be the
 * authenticated Gmail account, so without this header replies would go to
 * aaa.foods.sg@gmail.com instead of the company mailbox.
 */
export const REPLY_TO = 'info@aaagf.sg';

interface SmtpConfig {
  host?: string;
  port?: number;
  secure?: boolean;
  auth: { user: string; pass: string };
}

export function createSMTPTransporter(config: SmtpConfig = {
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.GOOGLE_EMAIL?.replace('<', '').replace('>', '') || '',
    pass: process.env.GOOGLE_APP_PASSWORD || '',
  },
}) {
  const transporter = nodemailer.createTransport({
    host: config.host || 'smtp.gmail.com',
    port: config.port || 587,
    secure: config.secure || false,
    auth: config.auth,
  });

  return transporter;
}

/**
 * Check if SMTP credentials are configured.
 * Returns true if both GOOGLE_EMAIL and GOOGLE_APP_PASSWORD are set.
 */
export function isSmtpConfigured(): boolean {
  const email = process.env.GOOGLE_EMAIL?.replace('<', '').replace('>', '').trim();
  const pass = process.env.GOOGLE_APP_PASSWORD?.trim();
  return Boolean(email && pass);
}

/**
 * Get SMTP configuration status for debugging.
 */
export function getSmtpStatus(): { configured: boolean; email?: string; hasPassword: boolean } {
  const email = process.env.GOOGLE_EMAIL?.replace('<', '').replace('>', '').trim();
  const pass = process.env.GOOGLE_APP_PASSWORD?.trim();
  return {
    configured: Boolean(email && pass),
    email: email || undefined,
    hasPassword: Boolean(pass),
  };
}