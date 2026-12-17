// Supabase — deliberately disabled. Contact form leads are stored
// exclusively in PostgreSQL (pgAdmin 4) via insertContactSubmission.
// This file is kept for import compatibility but Supabase storage is
// no longer used by the enquiries API route.

// Supabase client intentionally NOT created — all lead storage
// now goes through PostgreSQL only.

export const supabase = null;
export const supabaseAdmin = null;

export function isSupabaseConfigured(): boolean {
  return false;
}

export function isSupabaseAdminConfigured(): boolean {
  return false;
}

export interface EnquiryLead {
  // Kept for type-compat; not used at runtime.
  [key: string]: unknown;
}

export async function createEnquiryLead(
  lead: Omit<EnquiryLead, 'id' | 'created_at' | 'status'>
): Promise<{ data: EnquiryLead | null; error: Error | null }> {
  return { data: null, error: new Error('Supabase disabled — use PostgreSQL') };
}

export async function getEnquiryLeads(
  limit = 50,
  offset = 0
): Promise<{ data: EnquiryLead[] | null; error: Error | null }> {
  return { data: null, error: new Error('Supabase disabled — use PostgreSQL') };
}