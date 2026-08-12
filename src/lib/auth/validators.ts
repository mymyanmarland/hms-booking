import { z } from 'zod';

export const OTP_CODE_REGEX = /^\d{6}$/;

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(1, 'Name is required').min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const otpSchema = z.object({
  code: z.string().regex(OTP_CODE_REGEX, 'Enter the 6-digit code'),
});

export const emailSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

export const resetPasswordSchema = z
  .object({
    code: z.string().regex(OTP_CODE_REGEX, 'Enter the 6-digit code'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OtpInput = z.infer<typeof otpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export type FieldErrors = Partial<Record<string, string[]>>;

export function hasErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some((e) => e && e.length > 0);
}

function toFieldErrors(result: z.ZodSafeParseError<unknown>): FieldErrors {
  const fieldErrors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const path = issue.path[0] as string;
    if (!fieldErrors[path]) fieldErrors[path] = [];
    fieldErrors[path].push(issue.message);
  }
  return fieldErrors;
}

export function validateLogin(data: { email: string; password: string }): FieldErrors {
  const result = loginSchema.safeParse(data);
  if (result.success) return {};
  return toFieldErrors(result);
}

export function validateRegister(data: { name: string; email: string; password: string; confirmPassword: string }): FieldErrors {
  const result = registerSchema.safeParse(data);
  if (result.success) return {};
  return toFieldErrors(result);
}

export function validateOtp(code: string): FieldErrors {
  const result = otpSchema.safeParse({ code });
  if (result.success) return {};
  return toFieldErrors(result);
}

export function validateEmail(email: string): FieldErrors {
  const result = emailSchema.safeParse({ email });
  if (result.success) return {};
  return toFieldErrors(result);
}

export function validateResetPassword(
  code: string,
  password: string,
  confirmPassword: string
): FieldErrors {
  const result = resetPasswordSchema.safeParse({ code, password, confirmPassword });
  if (result.success) return {};
  return toFieldErrors(result);
}