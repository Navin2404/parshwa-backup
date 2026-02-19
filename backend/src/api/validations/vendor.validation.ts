import { z } from 'zod';

export const createVendorSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').max(200),
    contactPerson: z.string().max(200).optional(),
    email: z.string().email('Invalid email').optional().or(z.literal('')),
    phone: z.string().min(1, 'Phone is required').max(20),
    address: z.string().optional(),
    city: z.string().max(100).optional(),
    gstNumber: z.string().max(20).optional(),
    panNumber: z.string().max(20).optional(),
    bankName: z.string().max(200).optional(),
    bankAccount: z.string().max(50).optional(),
    bankIfsc: z.string().max(20).optional(),
    rating: z.number().min(0).max(5).optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'BLACKLISTED']).optional(),
  }),
});

export const updateVendorSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(200).optional(),
    contactPerson: z.string().max(200).optional(),
    email: z.string().email().optional().or(z.literal('')),
    phone: z.string().max(20).optional(),
    address: z.string().optional(),
    city: z.string().max(100).optional(),
    gstNumber: z.string().max(20).optional(),
    panNumber: z.string().max(20).optional(),
    bankName: z.string().max(200).optional(),
    bankAccount: z.string().max(50).optional(),
    bankIfsc: z.string().max(20).optional(),
    rating: z.number().min(0).max(5).optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'BLACKLISTED']).optional(),
  }),
});
