export type VendorStatus = 'ACTIVE' | 'INACTIVE' | 'BLACKLISTED';

export interface Vendor {
  id: number;
  name: string;
  contactPerson: string | null;
  email: string | null;
  phone: string;
  address: string | null;
  city: string | null;
  gstNumber: string | null;
  panNumber: string | null;
  bankName: string | null;
  bankAccount: string | null;
  bankIfsc: string | null;
  rating: number;
  status: VendorStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreateVendorPayload = Omit<Vendor, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateVendorPayload = Partial<CreateVendorPayload>;
