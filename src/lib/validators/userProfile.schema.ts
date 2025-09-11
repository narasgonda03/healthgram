import { z } from 'zod';

export const userSchema = z.object({
  displayImageLink: z.string().nullable().optional(),
  emailId: z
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

  mobileNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, { message: 'Invalid phone number !' }) // Ensures only digits
    .length(10, { message: 'Phone number must be exactly 10 digits' }) // Ensures exactly 10 digits
    .nonempty({ message: 'Phone number cannot be empty!' }),
});

export type User = z.infer<typeof userSchema>;

export const updateUserResponseSchema = z.object({
  message: z.string(),
  data: z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    type: z.enum(['customer', 'doctor']),
    maritalStatus: z.string(),
    gender: z.enum(['M', 'F', 'O']),
    dob: z.string(),
    mobile: z.string(),
    address: z.string().nullable(),
  }),
});
