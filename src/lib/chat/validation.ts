/**
 * AI Chat — request validation (zod). Every API body passes through here
 * before anything else touches it.
 */
import { z } from 'zod';

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(5)
  .max(254)
  .email('Enter a valid email address');

/** Step 1 — visitor details required before an OTP can be sent. */
export const detailsSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(80),
  email,
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s\-()]{6,19}$/, 'Enter a valid phone number'),
  country: z.string().trim().min(2, 'Select your country').max(60),
});

/** Step 2 — OTP verification. */
export const verifySchema = z.object({
  email,
  otp: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code'),
});

/** Step 3 — chat request. Only user/assistant turns; system is server-owned. */
export const chatSchema = z
  .object({
    messages: z
      .array(
        z.object({
          role: z.enum(['user', 'assistant']),
          content: z.string().trim().min(1).max(2000),
        })
      )
      .min(1)
      .max(20),
  })
  .refine((d) => d.messages[d.messages.length - 1].role === 'user', {
    message: 'Last message must come from the user',
  });

export type DetailsInput = z.infer<typeof detailsSchema>;
export type VerifyInput = z.infer<typeof verifySchema>;
export type ChatInput = z.infer<typeof chatSchema>;
