/**
 * AAA Global Foods — OTP verification email.
 *
 * Used by the chat signup flow (/api/chat/session) to deliver the 6-digit
 * one-time password. Sent via Google App Password SMTP only (no Resend).
 *
 * The original company logo is attached inline via CID (multipart/related)
 * so it renders in Gmail, Outlook and Apple Mail without depending on the
 * public site being reachable. Gmail strips data: URIs, so CID is required.
 */
import { EMAIL_LOGO_CID, emailLogoBuffer } from './assets';

export interface OtpEmailInput {
  /** Recipient email address. */
  to: string;
  /** 6-digit code. */
  otp: string;
  /** Minutes until the code expires (CHAT_CONFIG.otpTtlMs). */
  minutes: number;
  /** Visitor name, if supplied at signup. */
  name?: string;
}

export interface OtpEmailMessage {
  subject: string;
  html: string;
  text: string;
  attachments: { content: Buffer; filename: string; cid: string; contentType: string }[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Build the OTP verification email using the approved copy:
 * original company logo, greeting, thank-you line, verification code
 * block, 5-minute expiry, security bullets, AAA sign-off.
 */
export function buildOtpEmail(input: OtpEmailInput): OtpEmailMessage {
  const { otp } = input;

  // Original company logo as CID inline image (Gmail strips data: URIs;
  // CID multipart/related images render reliably).
  const logoUri = 'https://aaa-global-foods.vercel.app/logo/aaagf-logo-original.svg';

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify your email — AAA Global Foods</title>
</head>
<body style="margin:0;padding:0;background:#F4F1EA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#15181A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F1EA;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E5E1D8;border-radius:12px;overflow:hidden;">
          <!-- Header with original company logo (CID inline image) -->
          <tr>
            <td style="background:#12293F;padding:24px 32px;text-align:center;">
              <img src="${logoUri}" alt="AAA Global Foods"
                   width="64" height="80" style="display:block;margin:0 auto 10px;border:0;height:80px;width:auto;" />
              <div style="font-size:13px;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:#C9A227;">AAA Global Foods</div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px 36px 8px;">
              <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hello,</p>

              <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">
                Thank you for connecting with AAA Global Foods Pte. Ltd.
              </p>

              <p style="margin:0 0 24px;font-size:16px;line-height:1.6;">
                To securely verify your email address and continue your conversation with our AI assistant, please use the One-Time Password (OTP) below.
              </p>

              <p style="margin:0 0 12px;font-size:15px;line-height:1.6;font-weight:700;color:#15181A;">
                Your Verification Code
              </p>

              <!-- OTP code -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px;">
                <tr>
                  <td align="center" style="background:#FDF6E8;border:2px dashed #C9A227;border-radius:10px;padding:22px 12px;">
                    <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:38px;font-weight:700;letter-spacing:12px;color:#12293F;padding-left:12px;">
                      # ${escapeHtml(otp)}
                    </div>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;font-weight:700;color:#15181A;">
                This code expires in 5 minutes.
              </p>

              <p style="margin:0 0 10px;font-size:15px;line-height:1.6;font-weight:600;">For your security:</p>
              <ul style="margin:0 0 28px;padding-left:20px;font-size:15px;line-height:1.7;color:#4A5158;">
                <li>Do not share this code with anyone.</li>
                <li>AAA Global Foods will never ask you for your OTP.</li>
                <li>If you did not request this verification, you can safely ignore this email.</li>
              </ul>

              <p style="margin:0 0 28px;font-size:16px;line-height:1.6;">
                Thank you for connecting with us.
              </p>

              <!-- Sign-off -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="border-top:1px solid #E5E1D8;padding-top:20px;">
                <tr>
                  <td style="padding-top:20px;font-size:15px;line-height:1.7;">
                    <div style="font-weight:700;color:#12293F;">AAA Global Foods Pte. Ltd.</div>
                    <div>Singapore</div>
                    <div style="margin-top:8px;">Deals in Brand Name Foodstuffs</div>
                    <a href="https://aaa-global-foods.vercel.app/" target="_blank" rel="noopener noreferrer" style="color:#BE1E30;text-decoration:none;">https://aaagf.sg</a>
                  </td>
                </tr>
              </table>

              <p style="margin:24px 0 28px;font-size:12px;line-height:1.7;color:#8A8F94;">
                © AAA Global Foods Pte. Ltd. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

  const text = [
    'Hello,',
    '',
    'Thank you for connecting with AAA Global Foods Pte. Ltd.',
    '',
    'To securely verify your email address and continue your conversation with our AI assistant, please use the One-Time Password (OTP) below.',
    '',
    'Your Verification Code',
    '',
    `# ${otp}`,
    '',
    'This code expires in 5 minutes.',
    '',
    'For your security:',
    '- Do not share this code with anyone.',
    '- AAA Global Foods will never ask you for your OTP.',
    '- If you did not request this verification, you can safely ignore this email.',
    '',
    'Thank you for connecting with us.',
    '',
    'AAA Global Foods Pte. Ltd.',
    'Singapore',
    '',
    'Deals in Brand Name Foodstuffs',
    'https://aaagf.sg',
    '',
    '© AAA Global Foods Pte. Ltd. All rights reserved.',
  ].join('\n');

  return {
    subject: `Your AAA verification code: ${otp}`,
    html,
    text,
    // Original company logo attached inline via CID (multipart/related) —
    // Gmail renders CID images reliably, data: URIs are stripped.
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
