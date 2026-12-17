'use client';

import React, { useEffect, useState, FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Phone, MessageCircle, MapPin, Building2, Truck, Network, Ship, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { SERVICES } from '@/data/markets';
import { PRODUCTS } from '@/data/products';
import { BRANDS } from '@/data/brands';
import { cn } from '@/lib/utils';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

const ENQUIRY_TYPES = [
  { value: 'import-export', label: 'Import & Export' },
  { value: 'distribution', label: 'Distribution / Wholesale' },
  { value: 'supply-chain', label: 'Supply Chain' },
  { value: 'retail', label: 'Retail Listing' },
  { value: 'private-label', label: 'Private Label / Co-Manufacturing' },
  { value: 'general', label: 'General Enquiry' },
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number]['value'];

export default function ContactPageClient() {
  const [formData, setFormData] = useState({
    enquiryType: 'general' as EnquiryType,
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: 'SG',
    message: '',
    products: '',
    preferredContact: 'whatsapp',
    consent: false,
  });
  const [productSlug, setProductSlug] = useState('');
  const [brandSlug, setBrandSlug] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'fallback'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [formToken, setFormToken] = useState('');
  const [keystrokes, setKeystrokes] = useState(0);
  const renderedAtRef = React.useRef<number>(Date.now());

  // Fetch a signed timing token — proves the page loaded through JavaScript
  // and enforces a minimum human fill time server-side.
  useEffect(() => {
    let cancelled = false;

    const requestToken = async (attempt: number) => {
      try {
        const response = await fetch('/api/enquiries/token', { cache: 'no-store' });
        if (!response.ok) throw new Error('token request failed');
        const payload = (await response.json()) as { token?: string };
        if (!cancelled && payload.token) setFormToken(payload.token);
      } catch {
        if (!cancelled && attempt === 0) {
          window.setTimeout(() => void requestToken(1), 1500);
        }
      }
    };

    void requestToken(0);
    return () => {
      cancelled = true;
    };
  }, []);

  // Deep links from brand cards and service pages:
  // /contact-us?product=kitkat-original, ?brand=kitkat, ?type=wholesale
  // and /contact-us#import-export (etc.).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get('product');
    const brand = params.get('brand');
    const type = params.get('type');
    const hash = window.location.hash.replace('#', '');

    let nextType: EnquiryType = 'general';
    let nextMessage = '';
    let nextProducts = '';

    if (product) {
      const match = PRODUCTS.find((item) => item.slug === product || item.id === product);
      if (match) {
        setProductSlug(match.slug);
        nextProducts = match.name;
        nextMessage = `I would like more information about ${match.name}. Please share pack sizes, MOQs and pricing.`;
      }
    }

    if (brand) {
      const match = BRANDS.find((item) => item.id === brand);
      if (match) {
        setBrandSlug(match.id);
        nextProducts = nextProducts || match.name;
        nextMessage = `I would like more information about the ${match.name} range. Please share pack sizes, MOQs and pricing.`;
      }
    }

    if (type === 'wholesale') {
      nextType = 'distribution';
      nextMessage = nextMessage || 'I am interested in wholesale supply and distribution. Please contact me to discuss volumes and terms.';
    }

    if (type === 'supplier') {
      nextType = 'general';
      nextMessage = nextMessage || 'I would like to introduce my brand / products to AAA Global Foods as a potential supplier.';
    }

    if ((ENQUIRY_TYPES as readonly { value: string }[]).some((item) => item.value === hash)) {
      nextType = hash as EnquiryType;
    }

    setFormData((previous) => ({
      ...previous,
      enquiryType: nextType,
      products: nextProducts || previous.products,
      message: nextMessage || previous.message,
    }));

    if (hash) {
      window.setTimeout(() => {
        document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.contactName.trim()) newErrors.contactName = 'Contact name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Mobile number is required';
    if (!formData.country) newErrors.country = 'Please select a country';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.consent) newErrors.consent = 'You must consent to data processing';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      enquiryType: 'general',
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      country: 'SG',
      message: '',
      products: '',
      preferredContact: 'whatsapp',
      consent: false,
    });
    setProductSlug('');
    setBrandSlug('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!formToken) {
      setSubmitStatus('error');
      setStatusMessage(
        'The security check could not load. Please refresh the page and try again, or contact us on WhatsApp.'
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    const form = e.currentTarget;
    const honey = (new FormData(form).get('_honey') as string) || '';

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productSlug: productSlug || undefined,
          brandSlug: brandSlug || undefined,
          productsOfInterest: formData.products
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          _honey: honey,
          formToken,
          keystrokes,
          timeOnFormMs: Date.now() - renderedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        issues?: { message: string }[];
        fallbackEmail?: string;
        code?: string;
      };

      if (response.ok) {
        setSubmitStatus('success');
        setStatusMessage("Enquiry sent successfully. We'll respond within 2–4 business hours.");
        resetForm();
        form.reset();
        setKeystrokes(0);
        return;
      }

      if (response.status === 403) {
        setSubmitStatus('error');
        setStatusMessage(
          payload.error ||
            'We could not accept this submission. Please contact us on WhatsApp or email instead.'
        );
        return;
      }

      if (response.status === 503 && payload.fallbackEmail) {
        const subject = encodeURIComponent(
          `Website enquiry — ${formData.companyName || formData.contactName}`
        );
        const body = encodeURIComponent(
          [
            `Enquiry type: ${formData.enquiryType}`,
            `Company: ${formData.companyName}`,
            `Contact: ${formData.contactName}`,
            `Email: ${formData.email}`,
            `Phone: ${formData.phone || 'Not provided'}`,
            `Country: ${formData.country}`,
            `Products: ${formData.products || 'Not specified'}`,
            '',
            formData.message,
          ].join('\n')
        );
        window.location.href = `mailto:${payload.fallbackEmail}?subject=${subject}&body=${body}`;
        setSubmitStatus('fallback');
        setStatusMessage(
          `Online delivery is not configured, so your email app has been opened. Send the pre-filled email to ${payload.fallbackEmail} to complete your enquiry.`
        );
        return;
      }

      setSubmitStatus('error');
      setStatusMessage(
        payload.issues?.[0]?.message ||
          payload.error ||
          'Failed to send your enquiry. Please try again or contact us directly.'
      );
    } catch {
      setSubmitStatus('error');
      setStatusMessage(
        'Network error. Please check your connection and try again, or contact us on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setKeystrokes((count) => count + 1);
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <div>
      {/* Hero */}
      <section className="section bg-surface border-b border-line">
        <div className="container">
          <div className="max-w-3xl reveal">
            <span className="inline-block px-3 py-1 text-xs font-mono text-crimson bg-[color-mix(in_srgb,_var(--accent)_10%,_transparent)] rounded-full mb-4">
              Contact Us
            </span>
            <h1 className="font-display font-semibold text-4xl lg:text-6xl text-ink mb-6">
              Let's start
              <br />
              <span className="text-crimson">a conversation.</span>
            </h1>
            <p className="text-lg lg:text-xl text-ink-soft leading-relaxed">
              Import &amp; export · Distribution · Supply chain.
              WhatsApp, email, or form — we typically respond within a few hours during business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact + Form */}
      <section className="section" aria-labelledby="contact-heading">
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12">
            {/* Quick Contact Info */}
            <aside className="reveal lg:sticky lg:top-24 space-y-8">
              <div className="card p-6">
                <h3 className="font-display font-semibold text-lg text-ink mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <WhatsAppLink
                    href="https://wa.me/6589103786?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20products%20and%20services."
                    className="btn btn-whatsapp w-full justify-center"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </WhatsAppLink>
                  <div className="flex items-center gap-3 text-ink-soft">
                    <Phone className="w-5 h-5 text-crimson flex-shrink-0" aria-hidden="true" />
                    <a href="tel:+6589103786" className="hover:text-crimson transition-colors">+65 8910 3786</a>
                  </div>
                  <div className="flex items-center gap-3 text-ink-soft">
                    <Mail className="w-5 h-5 text-crimson flex-shrink-0" aria-hidden="true" />
                    <a href="mailto:info@aaagf.sg" className="hover:text-crimson transition-colors">info@aaagf.sg</a>
                  </div>
                  <div className="flex items-center gap-3 text-ink-soft">
                    <MapPin className="w-5 h-5 text-crimson flex-shrink-0" aria-hidden="true" />
                    <address className="not-italic">
                      10 Ubi Crescent, #06-51 Lobby C<br />
                      Ubi Techpark, Singapore 408564
                    </address>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="font-display font-semibold text-lg text-ink mb-4">Business Hours</h3>
                <dl className="space-y-2 text-sm text-ink-soft font-mono" role="list">
                  <div className="flex justify-between">
                    <dt>Monday – Friday</dt>
                    <dd className="text-ink">9:00 AM – 6:00 PM (SGT)</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Saturday</dt>
                    <dd className="text-ink">9:00 AM – 1:00 PM (SGT)</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Sunday</dt>
                    <dd className="text-ink">Closed</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Public Holidays</dt>
                    <dd className="text-ink">Closed</dd>
                  </div>
                </dl>
              </div>

              <div className="card p-6">
                <h3 className="font-display font-semibold text-lg text-ink mb-4">Company Details</h3>
                <dl className="space-y-2 text-sm text-ink-soft font-mono" role="list">
                  <div className="flex justify-between">
                    <dt>Legal Name</dt>
                    <dd className="text-ink">AAA Global Foods Pte. Ltd.</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>UEN</dt>
                    <dd className="text-ink">200309786E</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Incorporated</dt>
                    <dd className="text-ink">1 October 2003</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Former Name</dt>
                    <dd className="text-ink">AAA Exports</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Entity Type</dt>
                    <dd className="text-ink">Exempt Private Company Limited by Shares</dd>
                  </div>
                </dl>
              </div>
            </aside>

            {/* Enquiry Form */}
            <div className="reveal reveal-delay-1">
              <form id="enquiry-form" className="card p-6 lg:p-8 space-y-6" onSubmit={handleSubmit} noValidate>
                <header className="mb-4">
                  <h2 id="contact-heading" className="font-display font-semibold text-2xl lg:text-3xl text-ink">
                    Send an Enquiry
                  </h2>
                  <p className="text-ink-soft mt-1">
                    Tell us about your requirements and we'll get back to you shortly.
                  </p>
                </header>

                <div>
                  <label htmlFor="enquiryType" className="label">Enquiry Type *</label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    className="input"
                    value={formData.enquiryType}
                    onChange={(event) =>
                      setFormData((previous) => ({
                        ...previous,
                        enquiryType: event.target.value as EnquiryType,
                      }))
                    }
                    required
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Form Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="companyName" className="label">Company Name *</label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      className={cn('input', errors.companyName && 'border-error')}
                      placeholder="Your company name"
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                      autoComplete="organization"
                      aria-invalid={!!errors.companyName}
                      aria-describedby={errors.companyName ? 'company-name-error' : undefined}
                    />
                    {errors.companyName && <p className="form-error" id="company-name-error" aria-live="polite">{errors.companyName}</p>}
                  </div>
                  <div>
                    <label htmlFor="contactName" className="label">Full name *</label>
                    <input
                      type="text"
                      id="contactName"
                      name="contactName"
                      className={cn('input', errors.contactName && 'border-error')}
                      placeholder="Your name"
                      value={formData.contactName}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      aria-invalid={!!errors.contactName}
                      aria-describedby={errors.contactName ? 'contact-name-error' : undefined}
                    />
                    {errors.contactName && <p className="form-error" id="contact-name-error" aria-live="polite">{errors.contactName}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="label">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={cn('input', errors.email && 'border-error')}
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <p className="form-error" id="email-error" aria-live="polite">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="label">Mobile number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className={cn('input', errors.phone && 'border-error')}
                      placeholder="+65 8910 3786"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && <p className="form-error" id="phone-error" aria-live="polite">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="country" className="label">Country *</label>
                  <select
                    id="country"
                    name="country"
                    className={cn('input', errors.country && 'border-error')}
                    value={formData.country}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.country}
                    aria-describedby={errors.country ? 'country-error' : undefined}
                  >
                    <option value="">Select country</option>
                    <option value="SG">Singapore</option>
                    <option value="MY">Malaysia</option>
                    <option value="ID">Indonesia</option>
                    <option value="TH">Thailand</option>
                    <option value="VN">Vietnam</option>
                    <option value="PH">Philippines</option>
                    <option value="BD">Bangladesh</option>
                    <option value="IN">India</option>
                    <option value="AE">United Arab Emirates</option>
                    <option value="SA">Saudi Arabia</option>
                    <option value="QA">Qatar</option>
                    <option value="KW">Kuwait</option>
                    <option value="OM">Oman</option>
                    <option value="BH">Bahrain</option>
                    <option value="JO">Jordan</option>
                    <option value="BR">Brazil</option>
                    <option value="OTHER">Other</option>
                  </select>
                  {errors.country && <p className="form-error" id="country-error" aria-live="polite">{errors.country}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className={cn('input resize-y', errors.message && 'border-error')}
                    placeholder="Describe your requirement — products of interest, volumes, timelines, markets, certifications needed..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  ></textarea>
                  {errors.message && <p className="form-error" id="message-error" aria-live="polite">{errors.message}</p>}
                </div>

                {/* Products of Interest (optional) */}
                <div>
                  <label htmlFor="products" className="label">Products of Interest (optional)</label>
                  <input
                    type="text"
                    id="products"
                    name="products"
                    className="input"
                    placeholder="e.g., KitKat, Nescafé Classic, Maggi Noodles, Pringles, Quaker Oats 500g"
                    value={formData.products}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                  <p className="text-xs text-graphite-light mt-1">Comma-separated product names or SKUs</p>
                </div>

                {/* Preferred Contact */}
                <fieldset className="space-y-2">
                  <legend className="label">Preferred Contact Method</legend>
                  <div className="flex flex-wrap gap-4" role="radiogroup" aria-label="Preferred contact method">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="whatsapp"
                        checked={formData.preferredContact === 'whatsapp'}
                        onChange={handleChange}
                        className="w-4 h-4 rounded border-line text-crimson focus:ring-crimson"
                      />
                      <span className="text-sm text-ink">WhatsApp (fastest)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={formData.preferredContact === 'email'}
                        onChange={handleChange}
                        className="w-4 h-4 rounded border-line text-crimson focus:ring-crimson"
                      />
                      <span className="text-sm text-ink">Email</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={formData.preferredContact === 'phone'}
                        onChange={handleChange}
                        className="w-4 h-4 rounded border-line text-crimson focus:ring-crimson"
                      />
                      <span className="text-sm text-ink">Phone</span>
                    </label>
                  </div>
                </fieldset>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    className="w-4 h-4 rounded border-line text-crimson focus:ring-crimson mt-0.5"
                    checked={formData.consent}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? 'consent-error' : undefined}
                  />
                  <label htmlFor="consent" className="text-sm text-ink-soft">
                    I consent to AAA Global Foods Pte. Ltd. collecting and processing my data
                    to respond to this enquiry, in accordance with the{' '}
                    <a href="/privacy" className="text-crimson hover:underline">Privacy Policy</a>.
                    <span className="text-crimson">*</span>
                  </label>
                </div>
                {errors.consent && <p className="form-error" id="consent-error" aria-live="polite">{errors.consent}</p>}

                {/* Honeypot */}
                <input type="hidden" name="_honey" id="_honey" tabIndex={-1} autoComplete="off" />

                {/* Submit */}
                <button
                  type="submit"
                  id="submit-btn"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full lg:w-auto min-w-[200px] justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" aria-hidden="true" />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>

                <p className="text-xs text-graphite-light text-center">
                  By submitting, you agree to our{' '}
                  <a href="/privacy" className="text-crimson hover:underline">Privacy Policy</a>
                  {' '}and{' '}
                  <a href="/terms" className="text-crimson hover:underline">Terms of Use</a>.
                </p>

                {/* Success / error / fallback status */}
                <div aria-live="polite" aria-atomic="true">
                  {submitStatus === 'success' && (
                    <div className="card p-4 flex items-start gap-3 bg-green-50 border-green-200" role="status">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-green-800">{statusMessage}</span>
                    </div>
                  )}
                  {submitStatus === 'fallback' && (
                    <div className="card p-4 flex items-start gap-3 bg-amber-50 border-amber-200" role="status">
                      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="text-sm text-amber-900">
                        <p>{statusMessage}</p>
                        <p className="mt-2">
                          If your email app did not open, write to{' '}
                          <a href="mailto:info@aaagf.sg" className="font-semibold underline">info@aaagf.sg</a>{' '}
                          or{' '}
                          <WhatsAppLink
                            href="https://wa.me/6589103786"
                            className="font-semibold underline"
                          >
                            WhatsApp us
                          </WhatsAppLink>.
                        </p>
                      </div>
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="card p-4 flex items-start gap-3 bg-red-50 border-red-200" role="alert">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="text-sm text-red-800">
                        <p>{statusMessage}</p>
                        <p className="mt-2">
                          You can also reach us on{' '}
                          <WhatsAppLink
                            href="https://wa.me/6589103786"
                            className="font-semibold underline"
                          >
                            WhatsApp
                          </WhatsAppLink>{' '}
                          or{' '}
                          <a href="mailto:info@aaagf.sg" className="font-semibold underline">email</a>.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific Enquiry Anchors */}
      <section className="section bg-surface border-y border-line" aria-labelledby="service-enquiries-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal text-center">
            <h2 id="service-enquiries-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink">
              Service-Specific Enquiries
            </h2>
            <p className="text-lg text-ink-soft mt-3 max-w-2xl mx-auto">
              Jump directly to the right form section for your need.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {SERVICES.map((service, i) => (
              <article key={service.id} className={`reveal reveal-delay-${i} card p-6 text-center`}>
                <div className="w-12 h-12 rounded-lg bg-crimson/10 flex items-center justify-center mx-auto mb-4">
                  {service.id === 'import-export' && <Ship className="w-6 h-6 text-crimson" aria-hidden="true" />}
                  {service.id === 'distribution' && <Truck className="w-6 h-6 text-crimson" aria-hidden="true" />}
                  {service.id === 'supply-chain' && <Network className="w-6 h-6 text-crimson" aria-hidden="true" />}
                </div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{service.name}</h3>
                <p className="text-sm text-ink-soft mb-4">{service.shortDescription}</p>
                <Link
                  href={`/contact-us#${service.enquiryType}`}
                  className="btn btn-outline inline-flex"
                >
                  Enquire about {service.name}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
            {/* Retail Listing */}
            <article className="reveal reveal-delay-4 card p-6 text-center">
              <div className="w-12 h-12 rounded-lg bg-crimson/10 flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-6 h-6 text-crimson" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-lg text-ink mb-2">Retail Listing</h3>
              <p className="text-sm text-ink-soft mb-4">Supermarket, convenience, specialty placement in Singapore and SEA</p>
              <Link
                href="/contact-us#retail"
                className="btn btn-outline inline-flex"
              >
                Enquire about Retail
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
            {/* General */}
            <article className="reveal reveal-delay-5 card p-6 text-center">
              <div className="w-12 h-12 rounded-lg bg-crimson/10 flex items-center justify-center mx-auto mb-4">
                <Send className="w-6 h-6 text-crimson" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-lg text-ink mb-2">General Enquiry</h3>
              <p className="text-sm text-ink-soft mb-4">Media, careers, partnerships, investor relations, other</p>
              <Link
                href="/contact-us#general"
                className="btn btn-outline inline-flex"
              >
                General Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-dark text-paper text-center">
        <div className="container">
          <h2 className="font-display font-semibold text-4xl lg:text-5xl mb-4">
            Prefer WhatsApp?
          </h2>
          <p className="text-lg text-graphite-light mb-8 max-w-2xl mx-auto">
            Fastest response. Direct to the right person. Available Mon–Fri 9am–6pm, Sat 9am–1pm (SGT).
          </p>
          <WhatsAppLink
            href="https://wa.me/6589103786?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20products%20and%20services."
            className="btn btn-whatsapp text-lg px-8 py-3 inline-flex"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Chat on WhatsApp Now</span>
          </WhatsAppLink>
        </div>
      </section>
    </div>
  );
}