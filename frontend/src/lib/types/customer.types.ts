export interface Customer {
  id: number;
  name: string;
  company: string | null;
  email: string | null;
  phone: string;
  address: string | null;
  city: string | null;
  gstNumber: string | null;
  panNumber: string | null;
  creditLimit: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateCustomerPayload = Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateCustomerPayload = Partial<CreateCustomerPayload>;
