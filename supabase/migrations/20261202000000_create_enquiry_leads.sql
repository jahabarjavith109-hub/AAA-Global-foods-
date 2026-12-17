-- Enquiry leads storage for the contact form.
-- Run this in the Supabase SQL editor (or as a migration) before enabling
-- NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY.
--
-- Row Level Security is enabled with no public policies: only the service-role
-- key used by the server-side API route may read or write these rows.

create table if not exists public.enquiry_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  enquiry_type text not null,
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  country text not null,
  message text not null,
  products_of_interest text[],
  preferred_contact text not null check (preferred_contact in ('email', 'whatsapp', 'phone')),
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed')),
  source text not null default 'website' check (source in ('website', 'whatsapp', 'email', 'referral')),
  metadata jsonb
);

create index if not exists enquiry_leads_created_at_idx
  on public.enquiry_leads (created_at desc);

create index if not exists enquiry_leads_status_idx
  on public.enquiry_leads (status);

alter table public.enquiry_leads enable row level security;
