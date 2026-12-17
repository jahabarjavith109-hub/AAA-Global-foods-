-- Risk-analysis columns for contact_submissions.
-- Blocks bots/AI/spam while keeping every attempt (including blocked ones)
-- visible for review in pgAdmin.

ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS risk_score integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS risk_flags text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS is_blocked boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS blocked_reason text,
  ADD COLUMN IF NOT EXISTS form_token_age_ms integer;

CREATE INDEX IF NOT EXISTS idx_contact_submissions_blocked
  ON public.contact_submissions (is_blocked, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_risk
  ON public.contact_submissions (risk_score DESC);
