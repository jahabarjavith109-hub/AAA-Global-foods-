'use client';

/**
 * AiChatWidget — floating assistant with an email-OTP gate.
 *
 * Flow:  open → (session check) → details form → email OTP → chat.
 * Chat only unlocks after the server confirms the OTP; the server then
 * emails the visitor's details to the founder. All AI replies stream over
 * SSE — there is no keyword matching client- or server-side.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Loader2,
  LogOut,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type View = 'gate' | 'otp' | 'chat';

interface Details {
  name: string;
  email: string;
  phone: string;
  country: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const COUNTRIES = [
  'Singapore', 'Malaysia', 'Indonesia', 'Philippines', 'Thailand', 'Vietnam',
  'Myanmar', 'Cambodia', 'India', 'Sri Lanka', 'Bangladesh', 'Pakistan',
  'Nepal', 'China', 'Japan', 'South Korea', 'Taiwan', 'Hong Kong',
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman',
  'Bahrain', 'Jordan', 'Lebanon', 'Turkey', 'Israel', 'Brazil', 'United States',
  'United Kingdom', 'Australia', 'New Zealand', 'Canada', 'Germany', 'France',
  'Italy', 'Spain', 'Netherlands', 'South Africa', 'Nigeria', 'Kenya',
  'Egypt', 'Other',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;

const GREETING: ChatMessage = {
  id: 'greeting',
  role: 'assistant',
  content:
    "Hello! I'm the AAA Global Foods assistant. Ask me anything about our products, brands, services, markets — or anything else. How can I help?",
};

export function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>('gate');
  const [booting, setBooting] = useState(false);
  const [visitor, setVisitor] = useState<{ name: string; country: string } | null>(null);

  // Gate form
  const [details, setDetails] = useState<Details>({ name: '', email: '', phone: '', country: 'Singapore' });
  const [gateErrors, setGateErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const [sendingOtp, setSendingOtp] = useState(false);
  const [gateError, setGateError] = useState('');

  // OTP
  const [otp, setOtp] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [resendIn, setResendIn] = useState(0);

  // Chat
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [chatError, setChatError] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);

  /* ── Auto-open when already verified (Gmail OTP done once → chat opens directly) ── */
  const autoOpenedRef = useRef(false);
  useEffect(() => {
    if (autoOpenedRef.current) return;
    autoOpenedRef.current = true;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/chat/session/status', { cache: 'no-store' });
        if (!cancelled && res.ok) {
          const data = await res.json().catch(() => null);
          if (!cancelled && data?.verified) setOpen(true);
        }
      } catch {
        /* offline / no session — stay closed */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /* ── Session bootstrap — runs once per open (ref-guarded) ────────── */
  const sessionCheckedRef = useRef(false);
  useEffect(() => {
    if (!open) {
      sessionCheckedRef.current = false;
      return;
    }
    if (sessionCheckedRef.current || visitor) return;
    sessionCheckedRef.current = true;
    let cancelled = false;
    setBooting(true);
    (async () => {
      try {
        const res = await fetch('/api/chat/session/status', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && data.verified) {
            setVisitor(data.visitor ?? null);
            setView('chat');
          }
        }
      } catch {
        /* offline — stay on gate */
      } finally {
        if (!cancelled) setBooting(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, visitor]);

  /* ── Resend countdown ────────────────────────────────────────────── */
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  /* ── Auto-scroll ─────────────────────────────────────────────────── */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, streaming, view]);

  /* ── Escape closes ───────────────────────────────────────────────── */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  /* ── Open on demand (gated WhatsApp links dispatch this event) ───── */
  useEffect(() => {
    const onOpenRequest = () => setOpen(true);
    window.addEventListener('open-ai-chat', onOpenRequest);
    return () => window.removeEventListener('open-ai-chat', onOpenRequest);
  }, []);

  const validateGate = useCallback((): boolean => {
    const errs: Partial<Record<keyof Details, string>> = {};
    if (details.name.trim().length < 2) errs.name = 'Enter your full name';
    if (!EMAIL_RE.test(details.email.trim())) errs.email = 'Enter a valid email address';
    if (!PHONE_RE.test(details.phone.trim())) errs.phone = 'Enter a valid phone number';
    if (!details.country) errs.country = 'Select your country';
    setGateErrors(errs);
    return Object.keys(errs).length === 0;
  }, [details]);

  /* ── Step 1: request OTP ─────────────────────────────────────────── */
  const requestOtp = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setGateError('');
    if (!validateGate()) return;
    setSendingOtp(true);
    try {
      const res = await fetch('/api/chat/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: details.name.trim(),
          email: details.email.trim().toLowerCase(),
          phone: details.phone.trim(),
          country: details.country,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        // Handle SMTP not configured error
        if (data.code === 'SMTP_NOT_CONFIGURED') {
          setGateError('Email verification is temporarily unavailable. Please contact info@aaagf.sg directly to continue.');
          return;
        }
        setGateError(data.error ?? 'Could not send the code. Please try again.');
        return;
      }
      setOtp('');
      setOtpError('');
      // Dev fallback: when RESEND_API_KEY is not configured the server returns
      // the code so the flow stays testable. Never set in production.
      setDevOtp(typeof data.devOtp === 'string' ? data.devOtp : '');
      setResendIn(data.cooldownSec ?? 60);
      setView('otp');
      setTimeout(() => otpRef.current?.focus(), 150);
    } catch {
      setGateError('Network error. Check your connection and try again.');
    } finally {
      setSendingOtp(false);
    }
  };

  /* ── Step 2: verify OTP ──────────────────────────────────────────── */
  const verifyOtp = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setOtpError('Enter the 6-digit code');
      return;
    }
    setVerifying(true);
    setOtpError('');
    try {
      const res = await fetch('/api/chat/session/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: details.email.trim().toLowerCase(), otp }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setOtpError(data.error ?? 'Verification failed. Please try again.');
        if (/no longer valid|expired|new code/i.test(data.error ?? '')) {
          setTimeout(() => setView('gate'), 1600);
        }
        return;
      }
      setVisitor(data.visitor ?? null);
      setMessages([GREETING]);
      setView('chat');
      setTimeout(() => inputRef.current?.focus(), 200);
    } catch {
      setOtpError('Network error. Please try again.');
    } finally {
      setVerifying(false);
    }
  };

  /* ── Step 3: stream a chat reply ─────────────────────────────────── */
  const sendMessages = useCallback(
    async (history: ChatMessage[]) => {
      setStreaming(true);
      setChatError('');
      const placeholderId = `a-${Date.now()}`;
      setMessages((m) => [...m, { id: placeholderId, role: 'assistant', content: '' }]);

      try {
        const res = await fetch('/api/chat/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            // Server accepts max 20 turns — keep a rolling window.
            messages: history
              .filter((m) => m.content.trim().length > 0)
              .slice(-20)
              .map(({ role, content }) => ({ role, content })),
          }),
        });

        if (res.status === 401) {
          setMessages([GREETING]);
          setVisitor(null);
          setView('gate');
          setGateError('Your session expired. Please verify your email again.');
          return;
        }
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error ?? 'The assistant is unavailable right now.');
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error('Streaming not supported by this browser.');

        const decoder = new TextDecoder();
        let buffer = '';
        let assembled = '';

        const applyDelta = (text: string) => {
          assembled += text;
          setMessages((m) =>
            m.map((msg) => (msg.id === placeholderId ? { ...msg, content: assembled } : msg))
          );
        };

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split('\n\n');
          buffer = frames.pop() ?? '';
          for (const frame of frames) {
            let event = 'message';
            let dataLine = '';
            for (const line of frame.split('\n')) {
              if (line.startsWith('event:')) event = line.slice(6).trim();
              else if (line.startsWith('data:')) dataLine += line.slice(5).trim();
            }
            if (!dataLine) continue;
            let payload: { text?: string; message?: string } = {};
            try {
              payload = JSON.parse(dataLine);
            } catch {
              continue;
            }
            if (event === 'delta' && payload.text) applyDelta(payload.text);
            else if (event === 'error') {
              throw new Error(payload.message ?? 'The assistant hit an error.');
            }
          }
        }

        if (!assembled) {
          setMessages((m) => m.filter((msg) => msg.id !== placeholderId));
          setChatError('No reply received. Please try again.');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Something went wrong.';
        setMessages((m) => {
          const stillEmpty = m.some((x) => x.id === placeholderId && !x.content);
          return stillEmpty ? m.filter((x) => x.id !== placeholderId) : m;
        });
        setChatError(msg);
      } finally {
        setStreaming(false);
      }
    },
    []
  );

  const sendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || streaming) return;
    const next: ChatMessage[] = [...messages, { id: `u-${Date.now()}`, role: 'user', content: text }];
    setMessages(next);
    setInput('');
    if (inputRef.current) inputRef.current.style.height = '';
    await sendMessages(next);
  };

  const signOut = async () => {
    try {
      await fetch('/api/chat/session/status', { method: 'DELETE' });
    } catch {
      /* ignore */
    }
    setVisitor(null);
    setMessages([GREETING]);
    setDetails({ name: '', email: '', phone: '', country: 'Singapore' });
    setOtp('');
    setView('gate');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  /* ── Render ──────────────────────────────────────────────────────── */
  return (
    <>
      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="aa-chat-panel"
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        className={cn(
          'fixed right-6 bottom-24 lg:bottom-6 z-[210]',
          'inline-flex items-center justify-center w-14 h-14 rounded-full',
          'bg-dark text-paper shadow-lg hover:shadow-xl',
          'hover:bg-[#24486b] transition-all duration-300 ease-out',
          'focus-visible:outline-focus focus-visible:outline-2'
        )}
      >
        {open ? (
          <X className="w-6 h-6 transition-transform duration-300" aria-hidden="true" />
        ) : (
          <>
            <Bot className="w-7 h-7" aria-hidden="true" />
            <span
              className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-crimson rounded-full animate-ping opacity-75"
              aria-hidden="true"
            />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-crimson rounded-full" aria-hidden="true" />
          </>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          id="aa-chat-panel"
          role="dialog"
          aria-label="AAA Global Foods assistant"
          className={cn(
            'fixed z-[211] left-4 right-4 bottom-40 sm:left-auto sm:right-6 sm:w-[400px] lg:bottom-24',
            'h-[min(640px,calc(100dvh-180px))] lg:h-[min(660px,calc(100dvh-130px))]',
            'flex flex-col overflow-hidden rounded-xl',
            'bg-surface border border-line shadow-[0_24px_60px_-20px_rgb(15_36_56_0.45)]',
            'animate-[aa-chat-in_0.28s_cubic-bezier(0.16,1,0.3,1)]'
          )}
        >
          {/* Header */}
          <header className="flex items-center gap-3 px-4 py-3 bg-dark text-paper flex-shrink-0">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-crimson/90 flex-shrink-0">
              <Bot className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display font-semibold text-sm leading-tight">AAA Assistant</p>
              <p className="text-[11px] text-paper/70 flex items-center gap-1">
                {view === 'chat' && visitor ? (
                  <>
                    <ShieldCheck className="w-3 h-3 text-[#7dd3a0]" aria-hidden="true" />
                    Verified · {visitor.name.split(' ')[0]}
                  </>
                ) : (
                  'Email verification required'
                )}
              </p>
            </div>
            {view === 'chat' && visitor && (
              <button
                type="button"
                onClick={signOut}
                aria-label="Sign out of chat"
                title="Sign out"
                className="p-2 rounded-md text-paper/70 hover:text-paper hover:bg-white/10 transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="p-2 rounded-md text-paper/70 hover:text-paper hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          {/* ── Gate: details form ───────────────────────────────────── */}
          {view === 'gate' && (
            <div className="flex-1 overflow-y-auto p-5">
              <div className="mb-5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-crimson bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] rounded-full px-2.5 py-1">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Verified chat
                </span>
                <h3 className="font-display font-semibold text-xl text-ink mt-3 mb-1.5">
                  Before we start
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  We verify your email to keep the chat genuine. Your details go straight to our
                  founder — no spam, ever.
                </p>
              </div>

              {gateError && (
                <p role="alert" className="mb-4 text-sm text-[#b42318] bg-[#fef3f2] border border-[#fecdca] rounded-md px-3 py-2">
                  {gateError}
                </p>
              )}

              <form onSubmit={requestOtp} className="space-y-3.5" noValidate>
                <div>
                  <label htmlFor="aa-name" className="label">Full name *</label>
                  <input
                    id="aa-name"
                    type="text"
                    autoComplete="name"
                    className={cn('input', gateErrors.name && 'border-[#b42318]')}
                    placeholder="Your name"
                    value={details.name}
                    onChange={(e) => setDetails((d) => ({ ...d, name: e.target.value }))}
                    aria-invalid={!!gateErrors.name}
                  />
                  {gateErrors.name && <p className="form-error">{gateErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="aa-email" className="label">Email *</label>
                  <input
                    id="aa-email"
                    type="email"
                    autoComplete="email"
                    className={cn('input', gateErrors.email && 'border-[#b42318]')}
                    placeholder="you@company.com"
                    value={details.email}
                    onChange={(e) => setDetails((d) => ({ ...d, email: e.target.value }))}
                    aria-invalid={!!gateErrors.email}
                  />
                  {gateErrors.email && <p className="form-error">{gateErrors.email}</p>}
                </div>

                <div>
                  <label htmlFor="aa-phone" className="label">Mobile number *</label>
                  <input
                    id="aa-phone"
                    type="tel"
                    autoComplete="tel"
                    className={cn('input', gateErrors.phone && 'border-[#b42318]')}
                    placeholder="+65 8910 3786"
                    value={details.phone}
                    onChange={(e) => setDetails((d) => ({ ...d, phone: e.target.value }))}
                    aria-invalid={!!gateErrors.phone}
                  />
                  {gateErrors.phone && <p className="form-error">{gateErrors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="aa-country" className="label">Country *</label>
                  <select
                    id="aa-country"
                    className={cn('input', gateErrors.country && 'border-[#b42318]')}
                    value={details.country}
                    onChange={(e) => setDetails((d) => ({ ...d, country: e.target.value }))}
                    aria-invalid={!!gateErrors.country}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {gateErrors.country && <p className="form-error">{gateErrors.country}</p>}
                </div>

                <button
                  type="submit"
                  disabled={sendingOtp}
                  className="btn btn--primary w-full justify-center"
                >
                  {sendingOtp ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending code…</span>
                    </>
                  ) : (
                    <>
                      <span>Send verification code</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-graphite-light text-center leading-relaxed">
                  We email you a one-time code. By continuing you agree to our{' '}
                  <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-crimson hover:underline">Privacy Policy</a>.
                </p>
              </form>
            </div>
          )}

          {/* ── OTP entry ────────────────────────────────────────────── */}
          {view === 'otp' && (
            <div className="flex-1 overflow-y-auto p-5">
              <button
                type="button"
                onClick={() => setView('gate')}
                className="inline-flex items-center gap-1.5 text-xs text-ink-soft hover:text-ink transition-colors mb-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Change details
              </button>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-crimson bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] rounded-full px-2.5 py-1">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Step 2 of 2
              </span>
              <h3 className="font-display font-semibold text-xl text-ink mt-3 mb-1.5">
                Check your email
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed mb-5">
                We sent a 6-digit code to <span className="text-ink font-medium break-all">{details.email}</span>.
                It expires in 5 minutes.
              </p>

              {devOtp && (
                <div className="mb-4 text-sm text-[#8a4b00] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] border border-[color-mix(in_srgb,var(--accent)_45%,transparent)] rounded-md px-3 py-2">
                  <span className="font-mono font-semibold tracking-widest">{devOtp}</span>{' '}
                  <span className="text-[11px] block mt-0.5 opacity-80">
                    Dev mode — email delivery is not configured, so the code is shown here.
                  </span>
                </div>
              )}

              {otpError && (
                <p role="alert" className="mb-4 text-sm text-[#b42318] bg-[#fef3f2] border border-[#fecdca] rounded-md px-3 py-2">
                  {otpError}
                </p>
              )}

              <form onSubmit={verifyOtp} noValidate>
                <label htmlFor="aa-otp" className="label">Verification code *</label>
                <input
                  id="aa-otp"
                  ref={otpRef}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  className={cn(
                    'input text-center font-mono text-2xl tracking-[0.5em] py-3',
                    otpError && 'border-[#b42318]'
                  )}
                  placeholder="••••••"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                    setOtpError('');
                  }}
                  aria-invalid={!!otpError}
                />

                <button
                  type="submit"
                  disabled={verifying || otp.length !== 6}
                  className="btn btn--primary w-full justify-center mt-4"
                >
                  {verifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Verifying…</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Verify & start chatting</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-4 text-center">
                {resendIn > 0 ? (
                  <p className="text-xs text-graphite-light">
                    Resend code in <span className="font-mono text-ink-soft">{resendIn}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => void requestOtp()}
                    disabled={sendingOtp}
                    className="text-xs text-crimson hover:underline disabled:opacity-50"
                  >
                    {sendingOtp ? 'Sending…' : 'Resend code'}
                  </button>
                )}
              </div>

              <p className="text-[11px] text-graphite-light text-center mt-5 leading-relaxed">
                After verification, your name, mobile, email and country are shared with our
                founder so our team can follow up personally.
              </p>
            </div>
          )}

          {/* ── Chat ─────────────────────────────────────────────────── */}
          {view === 'chat' && (
            <>
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[var(--color-ivory)]"
                aria-live="polite"
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}
                  >
                    <div
                      className={cn(
                        'max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words',
                        m.role === 'user'
                          ? 'bg-dark text-paper rounded-br-sm'
                          : 'bg-surface border border-line text-ink rounded-bl-sm'
                      )}
                    >
                      {m.content || (
                        <span className="inline-flex items-center gap-1 text-ink-soft">
                          <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-bounce [animation-delay:0ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-bounce [animation-delay:150ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-bounce [animation-delay:300ms]" />
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {chatError && (
                  <p role="alert" className="text-xs text-[#b42318] bg-[#fef3f2] border border-[#fecdca] rounded-md px-3 py-2">
                    {chatError}{' '}
                    <button
                      type="button"
                      onClick={() => setChatError('')}
                      className="underline hover:no-underline"
                    >
                      Dismiss
                    </button>
                  </p>
                )}
              </div>

              <form
                onSubmit={sendMessage}
                className="flex items-end gap-2 p-3 border-t border-line bg-surface flex-shrink-0"
              >
                <label htmlFor="aa-input" className="sr-only">Message the assistant</label>
                <textarea
                  id="aa-input"
                  ref={inputRef}
                  rows={1}
                  className="input !min-h-[44px] !max-h-28 !resize-none py-2.5 text-sm"
                  placeholder="Ask anything…"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    // Auto-grow from 44px up to 112px, then scroll internally.
                    const el = e.target;
                    el.style.height = 'auto';
                    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
                  }}
                  onKeyDown={onKeyDown}
                />
                <button
                  type="submit"
                  disabled={streaming || !input.trim()}
                  aria-label="Send message"
                  className="btn btn--primary px-3.5 py-2.5 h-[44px] flex-shrink-0 disabled:opacity-40"
                >
                  {streaming ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </form>
              <p className="text-[10px] text-graphite-light text-center pb-2 bg-surface flex-shrink-0">
                AI assistant · answers are automated — contact our team for quotations
              </p>
            </>
          )}

          {/* Booting session check */}
          {booting && view === 'gate' && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface/80">
              <Loader2 className="w-6 h-6 animate-spin text-crimson" aria-hidden="true" />
            </div>
          )}
        </div>
      )}
    </>
  );
}
