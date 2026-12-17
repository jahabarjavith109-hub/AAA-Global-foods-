import nodemailer from 'nodemailer';

/**
 * From header shown to recipients: the display name is info@aaagf.sg
 * (what people see in the From column). The envelope sender stays the
 * authenticated Gmail account — Gmail SMTP rewrites any other address.
 */
export const MAIL_FROM = `"info@aaagf.sg" <${(process.env.GOOGLE_EMAIL || 'aaa.foods.sg@gmail.com').trim()}>`;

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