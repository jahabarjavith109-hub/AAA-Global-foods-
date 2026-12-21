/**
 * Email service — Google App Password SMTP.
 * No Resend dependency. All emails sent via nodemailer SMTP.
 *
 * Import createSMTPTransporter from @/lib/email/smtpTransport.
 * Exported functions:
 * - isEmailConfigured() — checks if GOOGLE_EMAIL + GOOGLE_APP_PASSWORD are set
 * - sendEnquiryNotification(data) — sends enquiry notification email
 * - sendEnquiryAutoReply(data) — sends OTP / auto-reply email
 * - buildOtpEmail({to, otp, minutes, name?}) — builds the OTP email template
 * - createSMTPTransporter() — creates the nodemailer transporter
 */
import { createSMTPTransporter, MAIL_FROM, REPLY_TO } from '@/lib/email/smtpTransport';
import { EMAIL_LOGO_CID, emailLogoBuffer } from '@/lib/email/assets';

/** Returns true if Google SMTP is configured (both env vars present). */
export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_EMAIL && process.env.GOOGLE_APP_PASSWORD
  );
}

/** SMTP transporter — initialized once at module load. */
const transporter = createSMTPTransporter();

/** Base from‑address used for all outgoing mail (display name: info@aaagf.sg). */
const FROM_EMAIL = MAIL_FROM;

/** Build the OTP email {subject, html, text, attachments}. */
export function buildOtpEmail({
  to,
  otp,
  minutes,
  name,
}: {
  to: string;
  otp: string;
  minutes: number;
  name?: string;
}) {
  const minutesLabel = `${minutes} minutes`;

  // Original company logo embedded as a CID inline image (multipart/related).
  // Gmail renders CID attachments reliably; data: URIs are stripped by Gmail.
  const logoUri = 'https://aaa-global-foods.vercel.app/logo/aaagf-logo-original.svg';

  const html = `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;">

      <!-- Original company logo -->
      <div style="text-align:center;padding:28px 20px 8px 20px;">
        <img src="${logoUri}" alt="AAA Global Foods"
             width="120" height="150" style="width:120px;height:auto;display:block;margin:0 auto;border:0;outline:none;text-decoration:none;" />
      </div>

      <div style="padding:12px 32px 32px 32px;">

        <p>Hello,</p>

        <p>Thank you for connecting with AAA Global Foods Pte. Ltd.</p>

        <p>To securely verify your email address and continue your conversation with our AI assistant, please use the One-Time Password (OTP) below.</p>

        <p style="font-weight:bold;margin-bottom:4px;">Your Verification Code</p>

        <div style="background:#FDF6E8;border:2px dashed #C9A227;border-radius:8px;
                    padding:18px;text-align:center;margin:14px 0;
                    font-size:32px;font-weight:bold;letter-spacing:8px;color:#12293F;">
          # ${otp}
        </div>

        <p style="font-weight:bold;">This code expires in 5 minutes.</p>

        <p>For your security:</p>
        <ul style="padding-left:20px;">
          <li>Do not share this code with anyone.</li>
          <li>AAA Global Foods will never ask you for your OTP.</li>
          <li>If you did not request this verification, you can safely ignore this email.</li>
        </ul>

        <p>Thank you for connecting with us.</p>

        <p style="margin-top:24px;">
          <strong>AAA Global Foods Pte. Ltd.</strong><br/>
          Singapore
        </p>

        <p>Deals in Brand Name Foodstuffs<br/>
          <a href="https://aaa-global-foods.vercel.app/" target="_blank" rel="noopener noreferrer" style="color:#12293F;">https://aaagf.sg</a>
        </p>

        <p style="font-size:12px;color:#888;margin-top:24px;">
          © AAA Global Foods Pte. Ltd. All rights reserved.
        </p>
      </div>
    </div>
  `;

  const text = `Hello,

Thank you for connecting with AAA Global Foods Pte. Ltd.

To securely verify your email address and continue your conversation with our AI assistant, please use the One-Time Password (OTP) below.

Your Verification Code

# ${otp}

This code expires in ${minutesLabel}.

For your security:
- Do not share this code with anyone.
- AAA Global Foods will never ask you for your OTP.
- If you did not request this verification, you can safely ignore this email.

Thank you for connecting with us.

AAA Global Foods Pte. Ltd.
Singapore

Deals in Brand Name Foodstuffs
https://aaagf.sg

© AAA Global Foods Pte. Ltd. All rights reserved.`;

  return {
    subject: `Your AAA verification code: ${otp}`,
    html,
    text,
    attachments: [
      {
        content: emailLogoBuffer(),
        filename: 'aaagf-logo.png',
        cid: EMAIL_LOGO_CID,
        contentType: 'image/png',
      },
    ],
  };
}

/** Enquiry notification data shape. */
interface EnquiryNotificationData {
  enquiryType: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string | null;
  country: string;
  message: string;
  productsOfInterest: string[];
  preferredContact: string;
  productSlug?: string;
  brandSlug?: string;
}

/** Send the enquiry notification email via Google SMTP. */
export async function sendEnquiryNotification(data: EnquiryNotificationData) {
  const html = `
    <h3>New AAA Global Foods enquiry</h3>
    <p><strong>Type:</strong> ${data.enquiryType}</p>
    <p><strong>Company:</strong> ${data.companyName}</p>
    <p><strong>Contact:</strong> ${data.contactName}</p>
    <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
    ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
    <p><strong>Country:</strong> ${data.country}</p>
    <p><strong>Message:</strong> ${data.message}</p>
    ${data.productsOfInterest.length > 0
      ? `<p><strong>Products of interest:</strong> ${data.productsOfInterest.join(', ')}</p>`
      : ''}
    <p><strong>Preferred contact:</strong> ${data.preferredContact}</p>
  `;

  const text = `New AAA Global Foods enquiry
Type: ${data.enquiryType}
Company: ${data.companyName}
Contact: ${data.contactName}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}` : ''}
Country: ${data.country}
Message: ${data.message}
${data.productsOfInterest.length > 0 ? `Products of interest: ${data.productsOfInterest.join(', ')}` : ''}
Preferred contact: ${data.preferredContact}`;

  await transporter.sendMail({
    from: FROM_EMAIL,
    to: process.env.GOOGLE_TO_EMAIL || 'info@aaagf.sg',
    // Reply goes straight to the customer who submitted the enquiry.
    replyTo: data.email,
    subject: `[AAA Global Foods] New ${data.enquiryType} Enquiry`,
    html,
    text,
  });

  return { success: true };
}

/** Send auto‑reply (OTP email) via Google SMTP. */
export async function sendEnquiryAutoReply(data: EnquiryNotificationData) {
  const minutes = 5;
  const otp = Math.floor(100000 + Math.random() * 900000)
    .toString()
    .slice(1); // 6‑digit code

  const email = buildOtpEmail({
    to: data.email,
    otp,
    minutes,
    name: data.contactName,
  });

  await transporter.sendMail({
    from: FROM_EMAIL,
    to: data.email,
    replyTo: REPLY_TO,
    subject: email.subject,
    html: email.html,
    text: email.text,
    attachments: email.attachments,
  });

  return { success: true };
}