import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Full name is required'),
  phone: z.string().min(10, 'Phone number is required'),
  role: z.enum(['CUSTOMER', 'EMPLOYEE']).default('CUSTOMER'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const quoteRequestSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  customerPhone: z.string().min(10, 'Phone is required'),
  customerEmail: z.string().email().optional().or(z.literal('')),
  vehicleYear: z.string().refine(val => !val || /^\d{4}$/.test(val), 'Invalid year'),
  vehicleMake: z.string().min(2, 'Make is required'),
  vehicleModel: z.string().min(2, 'Model is required'),
  vehicleVin: z.string().min(17, 'VIN must be 17 characters').optional().or(z.literal('')),
  pickupAddress: z.string().min(5, 'Address is required'),
  city: z.string().default('Chicago'),
  state: z.string().default('IL'),
  zipCode: z.string().min(5, 'ZIP code is required'),
  serviceId: z.string().optional(),
  notes: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Phone is required'),
  email: z.string().email().optional().or(z.literal('')),
  message: z.string().min(10, 'Message is too short'),
  city: z.string().default('Chicago'),
});

export const taskSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  description: z.string().optional(),
  employeeId: z.string().min(1, 'Employee is required'),
  quoteId: z.string().optional(),
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).default('OPEN'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  dueDate: z.string().datetime().optional().or(z.literal('')),
});

export const settingSchema = z.object({
  key: z.string().min(1, 'Key is required'),
  value: z.string().min(1, 'Value is required'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type TaskInput = z.infer<typeof taskSchema>;
export type SettingInput = z.infer<typeof settingSchema>;
