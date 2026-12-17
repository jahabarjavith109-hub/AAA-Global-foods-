import { resolveMx } from 'dns/promises';

/**
 * Server-side bot / AI / spam detection for the contact form.
 *
 * Every submission is scored. A score of 50 or more blocks the request.
 * All flags and the final score are stored with the row so submissions
 * can be reviewed in pgAdmin.
 */

/* ── User-Agent ─────────────────────────────────────────────────────── */

const BOT_UA_PATTERNS = [
  'curl/',
  'wget/',
  'python',
  'go-http-client',
  'java/',
  'libwww-perl',
  'scrapy',
  'axios/',
  'node-fetch',
  'okhttp',
  'httpx',
  'aiohttp',
  'httpie',
  'postman',
  'insomnia',
  'restsharp',
  'powershell',
  'headless',
  'phantomjs',
  'puppeteer',
  'playwright',
  'selenium',
  'webdriver',
  'HTTrack',
  'masscan',
  'nmap',
  'nikto',
  'sqlmap',
  'zgrab',
  'crawler',
  'spider',
  'slurp',
  'facebookexternalhit',
  'bingpreview',
  'applebot',
  'semrushbot',
  'ahrefsbot',
  'mj12bot',
  'dotbot',
  'blexbot',
  'petalbot',
];

export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false;
  const lower = userAgent.toLowerCase();
  return BOT_UA_PATTERNS.some((pattern) => lower.includes(pattern.toLowerCase()));
}

/* ── Email ──────────────────────────────────────────────────────────── */

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'guerrillamail.com',
  'guerrillamail.info',
  'tempmail.com',
  'temp-mail.org',
  'tempmailo.com',
  '10minutemail.com',
  '10minutemail.net',
  'throwaway.email',
  'yopmail.com',
  'yopmail.fr',
  'sharklasers.com',
  'getnada.com',
  'discard.email',
  'discardmail.com',
  'maildrop.cc',
  'fakeinbox.com',
  'fakemail.net',
  'trashmail.com',
  'trashmail.me',
  'dispostable.com',
  'moakt.cc',
  'mohmal.com',
  'nada.email',
  'tempail.com',
  'tempr.email',
  'emailondeck.com',
  '33mail.com',
  'byom.de',
  'spamgourmet.com',
  'burnermail.io',
  'linshiyouxiang.net',
  'ccmail.cc',
]);

const TEST_LOCAL_PART =
  /^(tests?|asdf|qwer|zxcv|abc|aaa|bbb|xxx|yyy|zzz|dummy|fake|sample|user|username|email|mail|admin|root|foo|bar|baz|temp|temporary|aaaa|abcd|qwerty)$/i;

export function emailDomain(email: string): string {
  const at = email.lastIndexOf('@');
  return at === -1 ? '' : email.slice(at + 1).toLowerCase();
}

export function assessEmail(email: string): string[] {
  const flags: string[] = [];
  const domain = emailDomain(email);
  const local = email.slice(0, email.lastIndexOf('@'));

  if (!domain || !domain.includes('.')) {
    flags.push('email_invalid_domain');
    return flags;
  }

  if (DISPOSABLE_DOMAINS.has(domain)) flags.push('disposable_email');
  if (TEST_LOCAL_PART.test(local)) flags.push('test_email_pattern');
  if (/^\d+$/.test(local)) flags.push('email_numeric_local_part');
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
    flags.push('email_invalid_domain');
  }

  return flags;
}

const mxCache = new Map<string, { result: 'yes' | 'no' | 'unknown'; at: number }>();
const MX_TTL_MS = 10 * 60 * 1000;

export async function domainHasMx(
  domain: string,
  timeoutMs = 2500
): Promise<'yes' | 'no' | 'unknown'> {
  if (!domain) return 'no';

  const cached = mxCache.get(domain);
  if (cached && Date.now() - cached.at < MX_TTL_MS) return cached.result;

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('mx_timeout')), timeoutMs);
  });

  try {
    const records = await Promise.race([resolveMx(domain), timeout]);
    const result: 'yes' | 'no' | 'unknown' =
      Array.isArray(records) && records.length > 0 ? 'yes' : 'no';
    mxCache.set(domain, { result, at: Date.now() });
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const result: 'yes' | 'no' | 'unknown' =
      message === 'mx_timeout' ? 'unknown' : 'no';
    mxCache.set(domain, { result, at: Date.now() });
    return result;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/* ── Phone ──────────────────────────────────────────────────────────── */

const SEQUENCES = ['0123456789', '1234567890', '9876543210', '11111111111', '00000000000'];

export function assessPhone(phone: string): string[] {
  const flags: string[] = [];
  const trimmed = phone.trim();

  if (/[a-zA-Z]/.test(trimmed)) flags.push('phone_contains_letters');
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) flags.push('phone_invalid_characters');

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7) flags.push('phone_too_short');
  if (digits.length > 15) flags.push('phone_too_long');
  if (digits.length >= 7 && /^(\d)\1+$/.test(digits)) flags.push('phone_repeated_digits');
  if (SEQUENCES.includes(digits)) flags.push('phone_sequential_digits');

  return flags;
}

/* ── Names & company ────────────────────────────────────────────────── */

const KEYBOARD_MASH =
  /^(asdf|qwer|zxcv|ghjk|sdfg|werty|ertyu|zxcvbn|poiuy|lkjhgf|aaaa|bbbb|cccc|dddd|testtest)/i;

export function assessNames(contactName: string, companyName: string): string[] {
  const flags: string[] = [];
  const name = contactName.trim();
  const company = companyName.trim();

  if (name.length < 2) flags.push('contact_name_too_short');
  if (/https?:\/\/|www\.|@\w+\.\w+/i.test(name)) flags.push('contact_name_contains_url');
  if (/^[\d\s+()-]+$/.test(name) && name.length > 0) flags.push('contact_name_digits_only');
  if (KEYBOARD_MASH.test(name)) flags.push('keyboard_mash_name');
  if (/https?:\/\/|www\./i.test(company)) flags.push('company_name_contains_url');
  if (company.length > 0 && /^[\d\s+()-]+$/.test(company)) {
    flags.push('company_name_digits_only');
  }

  return flags;
}

/* ── Country ────────────────────────────────────────────────────────── */

const VALID_COUNTRIES = new Set([
  'SG', 'MY', 'ID', 'TH', 'VN', 'PH', 'BD', 'IN', 'AE', 'SA', 'QA', 'KW',
  'OM', 'BH', 'JO', 'BR', 'OTHER',
  'US', 'GB', 'AU', 'NZ', 'CA', 'DE', 'FR', 'IT', 'ES', 'NL', 'SE', 'NO',
  'DK', 'FI', 'IE', 'CH', 'AT', 'BE', 'PT', 'PL', 'CZ', 'RU', 'UA', 'TR',
  'IL', 'EG', 'KE', 'NG', 'ZA', 'CN', 'HK', 'TW', 'JP', 'KR', 'MM', 'KH',
  'LA', 'NP', 'LK', 'PK', 'AF', 'IQ', 'IR', 'YE', 'SY', 'LB', 'KZ', 'UZ',
]);

export function assessCountry(country: string): string[] {
  const value = country.trim();
  if (value.length === 0) return ['invalid_country'];
  if (VALID_COUNTRIES.has(value.toUpperCase())) return [];
  // Full country names are also acceptable (e.g. "Singapore").
  if (value.length >= 3 && /^[A-Za-z\s.'-]+$/.test(value)) return [];
  return ['invalid_country'];
}

/* ── Message content ────────────────────────────────────────────────── */

const SPAM_PATTERNS: RegExp[] = [
  /\bcasino\b/i,
  /\bviagra\b/i,
  /\bcialis\b/i,
  /\bporn\b/i,
  /\badult dating\b/i,
  /\bescorts?\b/i,
  /\bbitcoin (investment|giveaway|airdrop)\b/i,
  /\bcrypto (giveaway|airdrop)\b/i,
  /\bseo (services?|backlinks?|ranking)\b/i,
  /\bguest post\b/i,
  /\bbacklinks?\b/i,
  /\bweight loss\b/i,
  /\bloan offer\b/i,
  /\bmake money fast\b/i,
  /\bwork from home\b/i,
  /\bfree followers\b/i,
  /\bcheap followers\b/i,
  /\bclick here now\b/i,
  /\bact now\b/i,
  /\blimited time offer\b/i,
  /\bwestern union\b/i,
  /\bwire transfer\b/i,
  /\bnigerian prince\b/i,
  /\binheritance (funds?|million)\b/i,
  /\bphishing\b/i,
  /\bmalware\b/i,
  /\bdownload (this|our) (file|attachment|document)\b/i,
  /\bwhatsapp me (now|only)\b/i,
  /\btelegram (me|contact)\b/i,
];

const AI_PHRASES = [
  'i hope this email finds you well',
  'i hope this message finds you well',
  'i hope you are doing well',
  'i hope you are well',
  'as an ai',
  'please do not hesitate',
  'do not hesitate to contact',
  'i am writing to',
  'to whom it may concern',
  'dear sir or madam',
  'dear sir/madam',
  "in today's competitive",
  "in today's fast-paced",
  'i would like to express my sincere',
  'thank you for your time and consideration',
  'i look forward to your response',
  'i look forward to hearing from you',
  'feel free to reach out',
  'i hope this helps',
  'it is important to note',
  'certainly!',
  'delve',
  'testament to',
  'furthermore',
  'moreover',
  'additionally',
];

export function analyzeContent(
  message: string,
  products: string,
  companyName: string
): string[] {
  const flags: string[] = [];
  const combined = `${message}\n${products}\n${companyName}`;
  const lower = combined.toLowerCase();

  // Spam / scam keyword hits (scored per hit, capped by the scorer).
  const spamHits = SPAM_PATTERNS.filter((pattern) => pattern.test(combined)).length;
  for (let i = 0; i < spamHits; i += 1) flags.push('spam_keyword');

  // AI-writing density.
  const aiHits = AI_PHRASES.filter((phrase) => lower.includes(phrase)).length;
  if (aiHits >= 4) flags.push('ai_phrase_strong');
  else if (aiHits >= 2) flags.push('ai_phrase_moderate');
  else if (aiHits >= 1) flags.push('ai_phrase_weak');

  // Link count.
  const urlMatches = combined.match(/https?:\/\/\S+|www\.\S+/gi) ?? [];
  if (urlMatches.length >= 3) flags.push('multiple_urls');
  else if (urlMatches.length === 2) flags.push('two_urls');
  else if (urlMatches.length === 1) flags.push('one_url');

  // Raw HTML injection attempts.
  if (/<\/?[a-z][^>]*>/i.test(combined)) flags.push('html_in_message');

  // Repetition: "aaaa…" walls or one word hammered out.
  const compact = combined.replace(/\s/g, '');
  if (compact.length >= 20) {
    const counts = new Map<string, number>();
    for (const char of compact) counts.set(char, (counts.get(char) ?? 0) + 1);
    const maxRatio = Math.max(...counts.values()) / compact.length;
    if (maxRatio > 0.6) flags.push('repeated_characters');
  }

  const words = lower.match(/[a-z]{4,}/g) ?? [];
  if (words.length >= 12) {
    const tally = new Map<string, number>();
    for (const word of words) tally.set(word, (tally.get(word) ?? 0) + 1);
    const maxRepeat = Math.max(...tally.values());
    if (maxRepeat >= 8) flags.push('repeated_words');
  }

  // Shouting.
  const letters = combined.replace(/[^a-zA-Z]/g, '');
  if (letters.length >= 40) {
    const upper = letters.replace(/[^A-Z]/g, '').length;
    if (upper / letters.length > 0.8) flags.push('all_caps_message');
  }

  return flags;
}

/* ── Risk scoring ───────────────────────────────────────────────────── */

const FLAG_SCORES: Record<string, number> = {
  honeypot_filled: 100,
  bot_user_agent: 100,

  missing_form_token: 55,
  invalid_form_token: 70,
  expired_form_token: 55,
  submitted_too_fast: 65,
  form_token_from_future: 70,

  disposable_email: 60,
  test_email_pattern: 55,
  email_numeric_local_part: 45,
  email_invalid_domain: 60,
  email_no_mx: 45,
  email_mx_unknown: 15,

  phone_contains_letters: 50,
  phone_too_short: 50,
  phone_too_long: 50,
  phone_repeated_digits: 55,
  phone_sequential_digits: 55,
  phone_invalid_characters: 45,

  contact_name_too_short: 45,
  contact_name_contains_url: 50,
  contact_name_digits_only: 45,
  keyboard_mash_name: 40,
  company_name_contains_url: 50,
  company_name_digits_only: 45,

  invalid_country: 35,

  spam_keyword: 30,
  ai_phrase_strong: 55,
  ai_phrase_moderate: 20,
  ai_phrase_weak: 8,
  multiple_urls: 55,
  two_urls: 25,
  one_url: 10,
  html_in_message: 40,
  repeated_characters: 50,
  repeated_words: 45,
  all_caps_message: 25,
  zero_interaction: 10,
  empty_user_agent: 30,
};

export const BLOCK_THRESHOLD = 50;

export interface RiskAssessment {
  score: number;
  blocked: boolean;
  flags: string[];
  reasons: string[];
}

export function scoreFlags(flags: string[]): RiskAssessment {
  const unique = [...new Set(flags)];
  const reasons: string[] = [];
  let score = 0;

  // Spam keywords are scored per occurrence but capped at 60.
  const spamCount = flags.filter((flag) => flag === 'spam_keyword').length;
  if (spamCount > 0) {
    score += Math.min(60, spamCount * FLAG_SCORES.spam_keyword!);
    reasons.push(`spam keywords ×${spamCount}`);
  }

  for (const flag of unique) {
    if (flag === 'spam_keyword') continue;
    const value = FLAG_SCORES[flag];
    if (value === undefined) continue;
    score += value;
    reasons.push(`${flag} (+${value})`);
  }

  score = Math.min(100, score);

  return {
    score,
    blocked: score >= BLOCK_THRESHOLD,
    flags: unique,
    reasons,
  };
}

/* ── Full assessment ────────────────────────────────────────────────── */

export interface AssessmentInput {
  userAgent: string | null;
  email: string;
  phone: string;
  contactName: string;
  companyName: string;
  country: string;
  message: string;
  products: string;
  tokenVerified: boolean;
  tokenReason?: string;
  tokenAgeMs: number | null;
  keystrokes: number;
  honeypot: string;
}

export async function assessSubmission(
  input: AssessmentInput
): Promise<RiskAssessment> {
  const flags: string[] = [];

  if (input.honeypot) flags.push('honeypot_filled');

  if (!input.userAgent || !input.userAgent.trim()) {
    flags.push('empty_user_agent');
  } else if (isBotUserAgent(input.userAgent)) {
    flags.push('bot_user_agent');
  }

  if (!input.tokenVerified && input.tokenReason) flags.push(input.tokenReason);

  flags.push(...assessEmail(input.email));
  flags.push(...assessPhone(input.phone));
  flags.push(...assessNames(input.contactName, input.companyName));
  flags.push(...assessCountry(input.country));
  flags.push(...analyzeContent(input.message, input.products, input.companyName));

  if (input.keystrokes <= 0) flags.push('zero_interaction');

  // MX lookup only when nothing has already hard-blocked the request.
  const preScore = scoreFlags(flags);
  if (!preScore.blocked) {
    const domain = emailDomain(input.email);
    const mx = await domainHasMx(domain);
    if (mx === 'no') flags.push('email_no_mx');
    else if (mx === 'unknown') flags.push('email_mx_unknown');
  }

  return scoreFlags(flags);
}
