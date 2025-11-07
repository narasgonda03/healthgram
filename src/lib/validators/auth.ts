import { z } from 'zod';

export type RegisterInput = z.infer<typeof registerUserSchema>;

export const registerUserSchema = z.object({
  username: z.string().trim().min(1, { message: 'Username is required' }),
  email: z
    .string()
    .trim()
    .min(1, { message: 'Email is required' })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
      message: 'Invalid email address',
    }),
  firstName: z
    .string()
    .trim()
    .min(1, { message: 'First name is required' })
    .max(255)
    .regex(/^[A-Za-z]+$/, {
      message: 'Invalid First Name',
    }),
  lastName: z
    .string()
    .trim()
    .min(1, { message: 'Last name is required' })
    .max(255)
    .regex(/^[A-Za-z]+$/, { message: 'Invalid Last name' }),

  gender: z.enum(['F', 'O', 'M'], {
    message: 'Gender is required',
  }),

  dob: z
    .string()
    .min(1, { message: 'DOB is required' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Invalid date -Use YYYY-MM-DD' }),

  mobile: z
    .string()
    .trim()
    .length(10, { message: 'Phone number must be exactly 10 digits' }) // Ensures exactly 10 digits
    .regex(/^[0-9]{10}$/, { message: 'Invalid phone number !' }) // Ensures only digits
    .nonempty({ message: 'Phone number cannot be empty!' }),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter (a-z)')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter (A-Z)')
    .regex(/\d/, 'Password must contain at least one number (0-9)')
    .regex(
      /[\W_]/,
      'Password must contain at least one special character (e.g. !@#$%^&*)'
    ),
  type: z
    .enum(['customer', 'doctor', 'pharmacy', 'diagnostic'])
    .default('customer'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: 'Email is required' })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
      message: 'Invalid email address',
    }),

  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

export type User = z.infer<typeof userSchema>;

export const userSchema = z.object({
  id: z.number(),
  displayImageLink: z.string().nullable(),
  firstName: z.string(),
  lastName: z.string(),
  emailId: z.string().email(),
  mobileNumber: z.string(), // you can add regex for number validation if needed
  dob: z.string(), // if you want to validate date format strictly, use regex
  gender: z.enum(['M', 'F', 'O', '']), // 'O' for others, if applicable
  type: z.enum(['doctor', 'customer']), // assuming only these two roles
  isDoctorVerified: z.boolean().optional(),
  address: z.string().nullable(),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: 'Email is required' })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
      message: 'Invalid email address',
    }),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const passwordSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter (a-z)')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter (A-Z)')
    .regex(/\d/, 'Password must contain at least one number (0-9)')
    .regex(
      /[\W_]/,
      'Password must contain at least one special character (e.g. !@#$%^&*)'
    ),

  confirmPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter (a-z)')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter (A-Z)')
    .regex(/\d/, 'Password must contain at least one number (0-9)')
    .regex(
      /[\W_]/,
      'Password must contain at least one special character (e.g. !@#$%^&*)'
    ),
});

export type PasswordInput = z.infer<typeof passwordSchema>;
