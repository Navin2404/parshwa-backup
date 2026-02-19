import { Order } from './order.types';

export type { PaymentStatus } from './order.types';

export interface Invoice {
  id: number;
  invoiceNumber: string;
  orderId: number;
  order?: Order;
  amount: number;
  dueDate: string;
  paymentStatus: 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE';
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CreateInvoicePayload = Omit<Invoice, 'id' | 'createdAt' | 'updatedAt' | 'order' | 'invoiceNumber'>;

export type UpdateInvoicePayload = Partial<Omit<CreateInvoicePayload, 'orderId'>>;
