/**
 * Booking form validation schemas using Zod
 * Shared between client forms and server actions
 */

import { z } from 'zod';

const isoDate = z
  .string()
  .min(1, 'Date is required')
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format');

const todayIso = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
  .refine(
    (value) => value >= new Date().toISOString().slice(0, 10),
    'Check-in date cannot be in the past',
  );

/**
 * Search form schema for date and guest selection
 */
export const searchFormSchema = z.object({
  checkIn: todayIso,
  checkOut: isoDate,
  adults: z.number().int().min(1, 'At least one adult required').max(6, 'Maximum 6 adults'),
  children: z.number().int().min(0).max(6, 'Maximum 6 children').default(0),
}).refine((data) => data.checkOut > data.checkIn, {
  path: ['checkOut'],
  message: 'Check-out must be after check-in',
});

export type SearchFormValues = z.infer<typeof searchFormSchema>;

/**
 * Guest information form schema
 */
export const guestInfoSchema = z.object({
  guestFirstName: z
    .string()
    .trim()
    .min(1, 'First name is required')
    .max(60, 'First name is too long'),
  guestLastName: z
    .string()
    .trim()
    .min(1, 'Last name is required')
    .max(60, 'Last name is too long'),
  guestEmail: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  guestPhone: z
    .string()
    .trim()
    .min(7, 'Phone number looks too short')
    .max(32, 'Phone number is too long')
    .optional()
    .or(z.literal('')),
  specialRequests: z
    .string()
    .trim()
    .max(500, 'Notes are too long')
    .optional()
    .or(z.literal('')),
});

export type GuestInfoFormValues = z.infer<typeof guestInfoSchema>;

/**
 * Payment form schema (card details + payment method)
 *
 * `method` chooses how the guest is paying:
 * - "CARD": cardNumber, cardExpiry, cardCvv, cardName are required.
 * - "CASH": card fields are skipped (the guest pays at the front desk).
 */
export const paymentSchema = z
  .object({
    method: z.enum(['CARD', 'CASH']),
    cardNumber: z.string().trim(),
    cardExpiry: z.string().trim(),
    cardCvv: z.string().trim(),
    cardName: z.string().trim(),
  })
  .superRefine((data, ctx) => {
    if (data.method !== 'CARD') return;

    if (data.cardNumber.replace(/\s+/g, '').length < 13) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardNumber'],
        message: 'Card number is too short',
      });
    } else if (data.cardNumber.length > 19) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardNumber'],
        message: 'Card number is too long',
      });
    } else if (!/^[\d\s]+$/.test(data.cardNumber)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardNumber'],
        message: 'Invalid card number',
      });
    }

    if (!/^\d{2}\/\d{2}$/.test(data.cardExpiry)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardExpiry'],
        message: 'Invalid expiry date format (MM/YY)',
      });
    }

    if (data.cardCvv.length < 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardCvv'],
        message: 'CVV is too short',
      });
    } else if (data.cardCvv.length > 4) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardCvv'],
        message: 'CVV is too long',
      });
    } else if (!/^\d+$/.test(data.cardCvv)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardCvv'],
        message: 'CVV must be numbers only',
      });
    }

    if (data.cardName.trim().length < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardName'],
        message: 'Cardholder name is required',
      });
    }
  });

export type PaymentFormValues = z.infer<typeof paymentSchema>;
