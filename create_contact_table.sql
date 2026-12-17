-- Create contact_submissions table for AAA Global Foods contact forms
-- Runs in pgAdmin 4 Query Tool on database: aaagf_websites
--
-- This table matches the insertContactSubmission function in src/lib/postgres/client.ts

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(254) NOT NULL,
  mobile_number VARCHAR(40) NOT NULL,
  country VARCHAR(80) NOT NULL,
  message TEXT,
  enquiry_type VARCHAR(50) NOT NULL,
  products_of_interest JSONB DEFAULT '[]'::jsonb,
  preferred_contact VARCHAR(20) DEFAULT 'whatsapp',
  consent BOOLEAN DEFAULT FALSE,
  ip_address INET,
  user_agent TEXT,
  risk_score INTEGER DEFAULT 0,
  risk_flags JSONB DEFAULT '[]'::jsonb,
  is_blocked BOOLEAN DEFAULT FALSE,
  blocked_reason TEXT,
  form_token_age_ms INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Grant permissions if running as postgres superuser
GRANT ALL ON public.contact_submissions TO aaagf_app;

-- Add comment for documentation
COMMENT ON TABLE public.contact_submissions IS 'AAA Global Foods contact form submissions';
COMMENT ON COLUMN public.contact_submissions.id IS 'Unique submission ID';
COMMENT ON COLUMN public.contact_submissions.full_name IS 'Full name of submitter';
COMMENT ON COLUMN public.contact_submissions.email IS 'Email address';
COMMENT ON COLUMN public.contact_submissions.mobile_number IS 'Mobile/phone number';
COMMENT ON COLUMN public.contact_submissions.country IS 'Country';
COMMENT ON COLUMN public.contact_submissions.message IS 'Message text';
COMMENT ON COLUMN public.contact_submissions.enquiry_type IS 'Type of enquiry (import-export, distribution, etc.)';
COMMENT ON COLUMN public.contact_submissions.products_of_interest IS 'JSON array of product interests';
COMMENT ON COLUMN public.contact_submissions.preferred_contact IS 'Preferred contact method (email, whatsapp, phone)';
COMMENT ON COLUMN public.contact_submissions.consent IS 'GDPR/consent flag';
COMMENT ON COLUMN public.contact_submissions.ip_address IS 'IP address as inet';
COMMENT ON COLUMN public.contact_submissions.user_agent IS 'User agent string';
COMMENT ON COLUMN public.contact_submissions.risk_score IS 'Bot/spam risk score';
COMMENT ON COLUMN public.contact_submissions.risk_flags IS 'JSON array of risk flags';
COMMENT ON COLUMN public.contact_submissions.is_blocked IS 'Whether submission was blocked';
COMMENT ON COLUMN public.contact_submissions.blocked_reason IS 'Reason if blocked';
COMMENT ON COLUMN public.contact_submissions.form_token_age_ms IS 'HMAC form token age in milliseconds';
COMMENT ON COLUMN public.contact_submissions.created_at IS 'Timestamp of submission creation';