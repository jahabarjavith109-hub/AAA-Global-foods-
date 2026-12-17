import { COMPANY_INFO } from '@/data/company';

export type LegalSlug = 'privacy' | 'terms' | 'cookies' | 'accessibility';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocumentData {
  slug: LegalSlug;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const CONTACT = `${COMPANY_INFO.contacts.email} · ${COMPANY_INFO.contacts.phone}`;

export const LEGAL_DOCUMENTS: Record<LegalSlug, LegalDocumentData> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    description:
      'How AAA Global Foods Pte. Ltd. collects, uses and protects personal data under Singapore’s PDPA.',
    updated: '2 December 2026',
    intro:
      'AAA Global Foods Pte. Ltd. (“AAA Global Foods”, “we”, “us”) respects your privacy. This policy explains how we collect, use, disclose and protect personal data when you visit aaagf.sg, contact us, or use our enquiry and AI chat services. We handle personal data in accordance with the Personal Data Protection Act 2012 (Singapore) (“PDPA”).',
    sections: [
      {
        heading: '1. Personal data we collect',
        paragraphs: [
          'We collect only the information we need to respond to your enquiry and operate the website. Depending on how you interact with us, this may include:',
        ],
        bullets: [
          'Contact details you submit — name, company, email address, phone number, country and enquiry details.',
          'Product and trade information you choose to share — brands, products, volumes, destinations and timelines.',
          'AI chat details — your name, email, phone and country when you verify a chat session, plus the messages you send.',
          'Technical information — IP address, browser type, device information and pages visited, used for security, rate limiting and aggregate analytics.',
        ],
      },
      {
        heading: '2. How we use your data',
        paragraphs: [
          'We use personal data to respond to enquiries, prepare quotations, arrange samples and shipments, manage supplier and customer relationships, prevent abuse of our website and chat service, comply with legal obligations, and improve our services.',
          'We do not sell your personal data. We do not use your enquiry details for unrelated marketing unless you separately agree.',
        ],
      },
      {
        heading: '3. Disclosure to service providers',
        paragraphs: [
          'We may share personal data with trusted providers who help us operate the website and respond to enquiries — for example email delivery, database hosting, website hosting and analytics providers. These providers process data on our instructions and under appropriate confidentiality and security obligations.',
          'We may also disclose data where required by law, regulation, court order or a lawful request from a public authority.',
        ],
      },
      {
        heading: '4. International transfers',
        paragraphs: [
          'Some service providers may process data outside Singapore. Where this happens, we take reasonable steps to ensure the data receives a comparable standard of protection, consistent with the PDPA’s transfer limitation obligations.',
        ],
      },
      {
        heading: '5. Retention',
        paragraphs: [
          'We retain enquiry and trade records for as long as needed to respond, maintain the business relationship, meet accounting and legal requirements, and resolve disputes. AI chat verification sessions expire after 12 hours. One-time passwords expire after 5 minutes. We delete or anonymise data that is no longer required.',
        ],
      },
      {
        heading: '6. Your rights',
        paragraphs: [
          'Subject to the PDPA, you may request access to the personal data we hold about you, ask us to correct it, withdraw consent for future use, or ask us to stop contacting you. To make a request, email us at the address below. We may need to verify your identity before acting on a request.',
          'Withdrawing consent may mean we can no longer respond to your enquiry or provide a requested service.',
        ],
      },
      {
        heading: '7. Security',
        paragraphs: [
          'We use administrative, technical and organisational safeguards designed to protect personal data against unauthorised access, loss, misuse and alteration. These include access controls, signed chat sessions, rate limiting and encrypted connections. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
        ],
      },
      {
        heading: '8. Cookies and analytics',
        paragraphs: [
          'We use a small number of cookies and similar technologies. The chat session cookie keeps you signed in to the AI chat after email verification. Analytics, if enabled, help us understand aggregate website usage. See our Cookie Policy for details and controls.',
        ],
      },
      {
        heading: '9. Children',
        paragraphs: [
          'Our website and trade services are intended for businesses and adults. We do not knowingly collect personal data from children under 13. If you believe a child has provided data, contact us and we will delete it.',
        ],
      },
      {
        heading: '10. Changes and contact',
        paragraphs: [
          'We may update this policy from time to time. The “last updated” date at the top shows the latest version. For privacy questions or requests, contact:',
          `${COMPANY_INFO.legalName} · UEN ${COMPANY_INFO.uen}`,
          `${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.line2}, Singapore ${COMPANY_INFO.address.postalCode}`,
          CONTACT,
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Use',
    description:
      'The terms that govern use of the AAA Global Foods website and its content.',
    updated: '2 December 2026',
    intro:
      'These Terms of Use govern your access to and use of aaagf.sg (the “Website”), operated by AAA Global Foods Pte. Ltd. By using the Website, you agree to these terms. If you do not agree, please do not use the Website.',
    sections: [
      {
        heading: '1. Website content is information, not an offer',
        paragraphs: [
          'The Website describes our import, export, distribution and supply-chain capabilities and the brand-name foodstuffs we deal in. Product listings, pack sizes, availability, certifications, images and descriptions are indicative only and may change without notice. Nothing on the Website is an offer capable of acceptance, a guarantee of supply, or a representation that a product is available in your market.',
          'All supply is subject to separate written agreement, product availability, regulatory approval in the destination market, and our standard terms of sale.',
        ],
      },
      {
        heading: '2. Trade marks and third-party brands',
        paragraphs: [
          'Brand names and logos shown on the Website — including Nestlé, KitKat, Nescafé, Milo, Maggi, Coffee-mate, Mars, Snickers, Bounty, Pringles, Orbit, Extra, Five, Mondelez, Toblerone, PepsiCo, Quaker, Lay’s, Doritos, Gatorade, Tropicana, Pepsi, 7UP, Mountain Dew and Bragg — are the property of their respective owners. They are shown to describe the products we deal in. Their display does not imply endorsement, sponsorship or an unqualified agency relationship unless we state so in writing.',
          'The AAA Global Foods name, logo and Website content are owned by or licensed to us and may not be copied, modified or used commercially without our prior written permission.',
        ],
      },
      {
        heading: '3. Permitted use',
        paragraphs: [
          'You may view, download and print pages for your own internal business evaluation. You must not:',
        ],
        bullets: [
          'Use the Website unlawfully or in a way that could damage, disable or impair it.',
          'Attempt to gain unauthorised access to any system, account or data.',
          'Scrape, harvest or systematically extract content or personal data.',
          'Submit false, misleading or fraudulent enquiries.',
          'Introduce malware or interfere with other users’ access.',
        ],
      },
      {
        heading: '4. Enquiries and communications',
        paragraphs: [
          'When you submit an enquiry, you confirm that the information you provide is accurate and that you are authorised to share it. Submitting an enquiry does not create a contract. We may decline or not respond to enquiries that are incomplete, unlawful or outside our trade scope.',
          'The AI chat assistant provides general information about our company, brands and services. It is not a binding quotation, technical advice or a substitute for a written commercial agreement.',
        ],
      },
      {
        heading: '5. Third-party links',
        paragraphs: [
          'The Website may link to third-party sites, including brand owners and our other businesses. We do not control those sites and are not responsible for their content, accuracy or privacy practices.',
        ],
      },
      {
        heading: '6. Disclaimer and limitation of liability',
        paragraphs: [
          'The Website is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, we disclaim implied warranties of merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the Website will be uninterrupted, error-free or free of harmful components.',
          'To the fullest extent permitted by law, AAA Global Foods is not liable for indirect, incidental, special or consequential loss arising from use of the Website, including lost profits or business interruption. Nothing in these terms excludes liability that cannot lawfully be excluded.',
        ],
      },
      {
        heading: '7. Governing law',
        paragraphs: [
          'These terms are governed by the laws of Singapore. The courts of Singapore have exclusive jurisdiction over disputes arising from the Website, subject to any mandatory consumer protections that apply.',
        ],
      },
      {
        heading: '8. Contact',
        paragraphs: [
          `Questions about these terms: ${CONTACT}.`,
          `${COMPANY_INFO.legalName} · UEN ${COMPANY_INFO.uen} · ${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.line2}, Singapore ${COMPANY_INFO.address.postalCode}`,
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    title: 'Cookie Policy',
    description:
      'How AAA Global Foods uses cookies and similar technologies on aaagf.sg.',
    updated: '2 December 2026',
    intro:
      'This Cookie Policy explains the cookies and similar technologies used on aaagf.sg, why we use them, and how you can control them. It should be read with our Privacy Policy.',
    sections: [
      {
        heading: '1. What cookies are',
        paragraphs: [
          'Cookies are small text files stored on your device when you visit a website. They can remember your preferences, keep a session active, or help a site understand how it is used. Similar technologies include local storage and pixels.',
        ],
      },
      {
        heading: '2. Cookies we use',
        bullets: [
          'Strictly necessary — the AI chat session cookie (aaa_chat_session) keeps you signed in after email verification. It is HTTP-only, SameSite=Lax and Secure in production. Without it, the chat cannot maintain a verified session.',
          'Security and rate limiting — server-side records may use your IP address to limit abusive requests and protect the enquiry and chat services. These are not advertising cookies.',
          'Analytics (only if enabled) — if Google Analytics or Google Tag Manager IDs are configured, those services may set cookies to measure aggregate website usage. We do not use them to sell personal data.',
        ],
      },
      {
        heading: '3. What we do not use',
        paragraphs: [
          'We do not use advertising cookies, cross-site behavioural targeting cookies, or social-media tracking pixels on this Website.',
        ],
      },
      {
        heading: '4. Managing cookies',
        paragraphs: [
          'You can block or delete cookies in your browser settings. Blocking the chat session cookie will prevent the AI chat from staying signed in; other parts of the Website should continue to work. To opt out of Google Analytics where enabled, use the Google Analytics opt-out browser add-on or your browser’s tracking controls.',
        ],
      },
      {
        heading: '5. Changes and contact',
        paragraphs: [
          `We may update this policy when our use of cookies changes. For questions, contact ${CONTACT}.`,
          `${COMPANY_INFO.legalName} · UEN ${COMPANY_INFO.uen}`,
        ],
      },
    ],
  },
  accessibility: {
    slug: 'accessibility',
    title: 'Accessibility',
    description:
      'Our commitment to making the AAA Global Foods website usable for everyone.',
    updated: '2 December 2026',
    intro:
      'AAA Global Foods wants everyone who visits aaagf.sg to be able to find information about our brands and services, and to contact us. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA as a practical target across the Website.',
    sections: [
      {
        heading: '1. What we have done',
        bullets: [
          'Semantic headings, landmarks and form labels to support screen readers.',
          'Keyboard-operable navigation, search, mobile menu, showroom and chat controls, with visible focus styles.',
          'Text and interface colours chosen for contrast against their backgrounds.',
          'Alternative text for meaningful images; decorative images marked as such.',
          'Support for reduced-motion preferences, including pausing decorative animation where practical.',
          'Form errors announced with live regions and linked to the relevant field.',
          'Responsive layouts that reflow on small screens and support browser zoom.',
        ],
      },
      {
        heading: '2. Known limitations',
        paragraphs: [
          'Some brand logos supplied by third parties contain embedded text that screen readers may announce imperfectly; adjacent text names the brand. The AI chat is a supplementary channel — all essential contact options are also available by phone, email and WhatsApp. Third-party embedded content, if added in future, may not fully meet our accessibility standards.',
        ],
      },
      {
        heading: '3. Feedback and assistance',
        paragraphs: [
          `If you experience a barrier, need information in another format, or would like help completing an enquiry, contact us at ${CONTACT}. Please tell us the page and what went wrong. We aim to acknowledge accessibility feedback within a few business days and will work on a reasonable fix or provide the information another way.`,
          `${COMPANY_INFO.legalName} · UEN ${COMPANY_INFO.uen} · ${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.line2}, Singapore ${COMPANY_INFO.address.postalCode}`,
        ],
      },
    ],
  },
};

export function getLegalDocument(slug: string): LegalDocumentData | undefined {
  return LEGAL_DOCUMENTS[slug as LegalSlug];
}
