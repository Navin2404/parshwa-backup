import { Vendor } from './vendor.types';

export interface Payable {
  id: number;
  vendorId: number;
  vendor?: Vendor;
  description: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  paymentStatus: 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE';
  reference: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CreatePayablePayload = Omit<Payable, 'id' | 'createdAt' | 'updatedAt' | 'vendor' | 'paidAmount'>;

export type UpdatePayablePayload = Partial<Omit<CreatePayablePayload, 'vendorId'>>;

export interface RecordPaymentPayload {
  id: number;
  amount: number;
  reference?: string;
}
