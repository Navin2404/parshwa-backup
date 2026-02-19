// ─────────────────────────────────────────────
// Mock Data — Replace with real API calls when backend is ready
// ─────────────────────────────────────────────

export type OrderStatus = 'Delivered' | 'In Progress' | 'Approved' | 'Raised';
export type PaymentStatus = 'Paid' | 'Partial' | 'Pending' | 'Overdue';
export type KycStatus = 'Verified' | 'Pending' | 'Rejected';
export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';
export type LabourStatus = 'In Progress' | 'Started' | 'Completed';
export type CashFlowType = 'Inflow' | 'Outflow';

export interface Order {
  id: string;
  enquiryDate: string;
  customerName: string;
  designer: string;
  city: string;
  status: OrderStatus;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  materials: string[];
  poNumber: string;
  piNumber: string;
  deliveryDate: string;
  paymentTerms: string;
  paymentStatus: PaymentStatus;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  city: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstNumber: string;
  rating: number;
  kycStatus: KycStatus;
  panCard: string;
  address: string;
  bankDetails: string;
}

export interface InventoryItem {
  id: string;
  material: string;
  category: string;
  warehouse: string;
  currentStock: number;
  minStock: number;
  unit: string;
  lastUpdated: string;
  turnaroundDays: number;
  monthlyMovement: number;
  status: StockStatus;
}

export interface Invoice {
  id: string;
  orderId: string;
  customerName: string;
  invoiceDate: string;
  amount: number;
  status: string;
  challanNumber: string;
  vehicleNumber: string | null;
  otpVerified: boolean;
  deliveryOtp: string;
  dispatchDate: string | null;
  deliveryDate: string | null;
}

export interface LabourEntry {
  id: string;
  siteName: string;
  contractor: string;
  orderId: string;
  workersAssigned: number;
  workType: string;
  startDate: string;
  expectedCompletion: string;
  progress: number;
  status: LabourStatus;
  dailyUpdates: {
    date: string;
    workers: number;
    workDone: string;
    progress: number;
  }[];
}

export interface Payable {
  id: string;
  vendorName: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: PaymentStatus;
  orderId: string;
  daysOverdue: number;
  category: string;
}

export interface Receivable {
  id: string;
  customerName: string;
  invoiceNumber: string;
  amount: number;
  received: number;
  balance: number;
  dueDate: string;
  status: PaymentStatus | 'Received';
  orderId: string;
  daysOverdue: number;
}

export interface WorkingCapitalEntry {
  id: string;
  date: string;
  type: CashFlowType;
  category: string;
  description: string;
  amount: number;
  reference: string;
}

export const mockOrders: Order[] = [
  {
    id: 'ORD-2026-001',
    enquiryDate: '2026-02-01',
    customerName: 'Elegant Interiors Pvt Ltd',
    designer: 'Rajesh Kumar',
    city: 'Mumbai',
    status: 'Delivered',
    totalAmount: 245000,
    paidAmount: 245000,
    dueAmount: 0,
    materials: ['Plywood - Greenply 18mm', 'Glass - 8mm Toughened'],
    poNumber: 'PO-EI-234',
    piNumber: 'PI-2026-001',
    deliveryDate: '2026-02-10',
    paymentTerms: '30 days',
    paymentStatus: 'Paid',
  },
  {
    id: 'ORD-2026-002',
    enquiryDate: '2026-02-03',
    customerName: 'Modern Homes Design Studio',
    designer: 'Priya Sharma',
    city: 'Pune',
    status: 'In Progress',
    totalAmount: 180000,
    paidAmount: 90000,
    dueAmount: 90000,
    materials: ['Veneer - Teak', 'Plywood - Century 12mm'],
    poNumber: 'PO-MH-445',
    piNumber: 'PI-2026-002',
    deliveryDate: '2026-02-18',
    paymentTerms: '50% advance, 50% on delivery',
    paymentStatus: 'Partial',
  },
  {
    id: 'ORD-2026-003',
    enquiryDate: '2026-02-05',
    customerName: 'Luxury Living Interiors',
    designer: 'Amit Patel',
    city: 'Thane',
    status: 'Approved',
    totalAmount: 325000,
    paidAmount: 162500,
    dueAmount: 162500,
    materials: ['Glass - 10mm Frosted', 'Plywood - Greenply 18mm', 'Hardware Kit'],
    poNumber: 'PO-LL-789',
    piNumber: 'PI-2026-003',
    deliveryDate: '2026-02-20',
    paymentTerms: '50% advance, 50% on delivery',
    paymentStatus: 'Partial',
  },
  {
    id: 'ORD-2026-004',
    enquiryDate: '2026-02-08',
    customerName: 'Royal Decor Solutions',
    designer: 'Sneha Desai',
    city: 'Nashik',
    status: 'Raised',
    totalAmount: 156000,
    paidAmount: 0,
    dueAmount: 156000,
    materials: ['Plywood - Century 16mm', 'Laminate - Merino'],
    poNumber: 'PO-RD-512',
    piNumber: 'PI-2026-004',
    deliveryDate: '2026-02-25',
    paymentTerms: '100% on delivery',
    paymentStatus: 'Pending',
  },
  {
    id: 'ORD-2026-005',
    enquiryDate: '2026-02-10',
    customerName: 'Urban Spaces Design Co.',
    designer: 'Vikram Singh',
    city: 'Mumbai',
    status: 'In Progress',
    totalAmount: 289000,
    paidAmount: 289000,
    dueAmount: 0,
    materials: ['Glass - 12mm Tinted', 'Plywood - Greenply 18mm', 'Veneer - Walnut'],
    poNumber: 'PO-US-678',
    piNumber: 'PI-2026-005',
    deliveryDate: '2026-02-22',
    paymentTerms: '100% advance',
    paymentStatus: 'Paid',
  },
];

export const mockVendors: Vendor[] = [
  {
    id: 'VEN-001',
    name: 'Greenply Industries Ltd',
    category: 'Plywood Manufacturer',
    city: 'Mumbai',
    contactPerson: 'Rajesh Mehta',
    phone: '+91 98765 43210',
    email: 'rajesh@greenply.com',
    gstNumber: '27AAACP1234A1Z5',
    rating: 4.8,
    kycStatus: 'Verified',
    panCard: 'AAACP1234A',
    address: 'Plot 45, MIDC Industrial Area, Andheri East, Mumbai - 400093',
    bankDetails: 'HDFC Bank, Acc: 50200012345678',
  },
  {
    id: 'VEN-002',
    name: 'Century Plyboards',
    category: 'Plywood Manufacturer',
    city: 'Pune',
    contactPerson: 'Suresh Patil',
    phone: '+91 98234 56789',
    email: 'suresh@centuryply.com',
    gstNumber: '27BBBCP5678B2Z6',
    rating: 4.6,
    kycStatus: 'Verified',
    panCard: 'BBBCP5678B',
    address: 'Survey No. 123, Pimpri-Chinchwad, Pune - 411018',
    bankDetails: 'ICICI Bank, Acc: 60100098765432',
  },
  {
    id: 'VEN-003',
    name: 'Saint-Gobain Glass India',
    category: 'Glass Manufacturer',
    city: 'Chennai',
    contactPerson: 'Arun Kumar',
    phone: '+91 94567 89012',
    email: 'arun@saint-gobain.com',
    gstNumber: '33CCCSG9012C3Z7',
    rating: 4.9,
    kycStatus: 'Verified',
    panCard: 'CCCSG9012C',
    address: 'Industrial Estate, Sriperumbudur, Chennai - 602105',
    bankDetails: 'Axis Bank, Acc: 91200054321098',
  },
  {
    id: 'VEN-004',
    name: 'AGL (Asahi Glass Limited)',
    category: 'Glass Manufacturer',
    city: 'Nashik',
    contactPerson: 'Deepak Joshi',
    phone: '+91 97123 45678',
    email: 'deepak@aglindia.com',
    gstNumber: '27DDDAGL3456D4Z8',
    rating: 4.5,
    kycStatus: 'Pending',
    panCard: 'DDDAGL3456D',
    address: 'MIDC Area, Satpur, Nashik - 422007',
    bankDetails: 'State Bank of India, Acc: 12345678901234',
  },
  {
    id: 'VEN-005',
    name: 'Merino Laminates',
    category: 'Laminate Supplier',
    city: 'Mumbai',
    contactPerson: 'Karan Shah',
    phone: '+91 99876 54321',
    email: 'karan@merinolam.com',
    gstNumber: '27EEEML6789E5Z9',
    rating: 4.7,
    kycStatus: 'Verified',
    panCard: 'EEEML6789E',
    address: 'Andheri-Kurla Road, Andheri East, Mumbai - 400059',
    bankDetails: 'Kotak Mahindra Bank, Acc: 78901234567890',
  },
];

export const mockInventory: InventoryItem[] = [
  { id: 'INV-001', material: 'Plywood - Greenply 18mm', category: 'Plywood', warehouse: 'Mumbai Main Warehouse', currentStock: 450, minStock: 200, unit: 'Sheets', lastUpdated: '2026-02-12', turnaroundDays: 7, monthlyMovement: 180, status: 'In Stock' },
  { id: 'INV-002', material: 'Glass - 8mm Toughened', category: 'Glass', warehouse: 'Mumbai Main Warehouse', currentStock: 320, minStock: 150, unit: 'Sq.Ft', lastUpdated: '2026-02-13', turnaroundDays: 10, monthlyMovement: 250, status: 'In Stock' },
  { id: 'INV-003', material: 'Veneer - Teak', category: 'Veneer', warehouse: 'Thane Warehouse', currentStock: 85, minStock: 100, unit: 'Sq.Ft', lastUpdated: '2026-02-11', turnaroundDays: 14, monthlyMovement: 120, status: 'Low Stock' },
  { id: 'INV-004', material: 'Plywood - Century 12mm', category: 'Plywood', warehouse: 'Mumbai Main Warehouse', currentStock: 280, minStock: 150, unit: 'Sheets', lastUpdated: '2026-02-13', turnaroundDays: 8, monthlyMovement: 160, status: 'In Stock' },
  { id: 'INV-005', material: 'Glass - 10mm Frosted', category: 'Glass', warehouse: 'Thane Warehouse', currentStock: 140, minStock: 100, unit: 'Sq.Ft', lastUpdated: '2026-02-12', turnaroundDays: 12, monthlyMovement: 95, status: 'In Stock' },
  { id: 'INV-006', material: 'Laminate - Merino', category: 'Laminate', warehouse: 'Mumbai Main Warehouse', currentStock: 65, minStock: 80, unit: 'Sheets', lastUpdated: '2026-02-10', turnaroundDays: 9, monthlyMovement: 75, status: 'Low Stock' },
];

export const mockInvoices: Invoice[] = [
  { id: 'INV-2026-001', orderId: 'ORD-2026-001', customerName: 'Elegant Interiors Pvt Ltd', invoiceDate: '2026-02-08', amount: 245000, status: 'Delivered', challanNumber: 'CH-001', vehicleNumber: 'MH-01-AB-1234', otpVerified: true, deliveryOtp: '5432', dispatchDate: '2026-02-09', deliveryDate: '2026-02-10' },
  { id: 'INV-2026-002', orderId: 'ORD-2026-002', customerName: 'Modern Homes Design Studio', invoiceDate: '2026-02-10', amount: 180000, status: 'In Transit', challanNumber: 'CH-002', vehicleNumber: 'MH-12-CD-5678', otpVerified: false, deliveryOtp: '7891', dispatchDate: '2026-02-12', deliveryDate: null },
  { id: 'INV-2026-003', orderId: 'ORD-2026-003', customerName: 'Luxury Living Interiors', invoiceDate: '2026-02-11', amount: 325000, status: 'Preparing', challanNumber: 'CH-003', vehicleNumber: null, otpVerified: false, deliveryOtp: '2345', dispatchDate: null, deliveryDate: null },
];

export const mockLabour: LabourEntry[] = [
  { id: 'LAB-001', siteName: 'Elegant Interiors - Bandra Site', contractor: 'Ramesh Contractors', orderId: 'ORD-2026-001', workersAssigned: 8, workType: 'Installation - Plywood & Glass', startDate: '2026-02-10', expectedCompletion: '2026-02-15', progress: 75, status: 'In Progress', dailyUpdates: [{ date: '2026-02-10', workers: 8, workDone: 'Base structure completed', progress: 25 }, { date: '2026-02-11', workers: 8, workDone: 'Plywood fitting 50% done', progress: 50 }, { date: '2026-02-12', workers: 7, workDone: 'Glass installation started', progress: 75 }] },
  { id: 'LAB-002', siteName: 'Modern Homes - Pune Project', contractor: 'Suresh Labour Works', orderId: 'ORD-2026-002', workersAssigned: 6, workType: 'Veneer & Plywood Installation', startDate: '2026-02-13', expectedCompletion: '2026-02-18', progress: 40, status: 'In Progress', dailyUpdates: [{ date: '2026-02-13', workers: 6, workDone: 'Site preparation completed', progress: 20 }] },
  { id: 'LAB-003', siteName: 'Luxury Living - Thane Villa', contractor: 'Apex Installations', orderId: 'ORD-2026-003', workersAssigned: 10, workType: 'Complete Interior - Glass & Wood', startDate: '2026-02-15', expectedCompletion: '2026-02-25', progress: 10, status: 'Started', dailyUpdates: [] },
];

export const mockPayables: Payable[] = [
  { id: 'PAY-001', vendorName: 'Greenply Industries Ltd', invoiceNumber: 'GP-INV-234', amount: 145000, dueDate: '2026-02-20', status: 'Pending', orderId: 'ORD-2026-001', daysOverdue: 0, category: 'Material Purchase' },
  { id: 'PAY-002', vendorName: 'Century Plyboards', invoiceNumber: 'CP-INV-567', amount: 98000, dueDate: '2026-02-15', status: 'Overdue', orderId: 'ORD-2026-002', daysOverdue: 2, category: 'Material Purchase' },
  { id: 'PAY-003', vendorName: 'Saint-Gobain Glass India', invoiceNumber: 'SG-INV-890', amount: 175000, dueDate: '2026-02-25', status: 'Pending', orderId: 'ORD-2026-003', daysOverdue: 0, category: 'Material Purchase' },
  { id: 'PAY-004', vendorName: 'Ramesh Contractors', invoiceNumber: 'RC-INV-123', amount: 45000, dueDate: '2026-02-18', status: 'Pending', orderId: 'ORD-2026-001', daysOverdue: 0, category: 'Labour Payment' },
];

export const mockReceivables: Receivable[] = [
  { id: 'REC-001', customerName: 'Elegant Interiors Pvt Ltd', invoiceNumber: 'INV-2026-001', amount: 245000, received: 245000, balance: 0, dueDate: '2026-03-10', status: 'Received', orderId: 'ORD-2026-001', daysOverdue: 0 },
  { id: 'REC-002', customerName: 'Modern Homes Design Studio', invoiceNumber: 'INV-2026-002', amount: 180000, received: 90000, balance: 90000, dueDate: '2026-02-28', status: 'Partial', orderId: 'ORD-2026-002', daysOverdue: 0 },
  { id: 'REC-003', customerName: 'Luxury Living Interiors', invoiceNumber: 'INV-2026-003', amount: 325000, received: 162500, balance: 162500, dueDate: '2026-03-05', status: 'Partial', orderId: 'ORD-2026-003', daysOverdue: 0 },
  { id: 'REC-004', customerName: 'Royal Decor Solutions', invoiceNumber: 'INV-2026-004', amount: 156000, received: 0, balance: 156000, dueDate: '2026-02-14', status: 'Overdue', orderId: 'ORD-2026-004', daysOverdue: 3 },
];

export const mockWorkingCapital: WorkingCapitalEntry[] = [
  { id: 'WC-001', date: '2026-02-01', type: 'Inflow', category: 'Customer Payment', description: 'Elegant Interiors - Full Payment', amount: 245000, reference: 'REC-001' },
  { id: 'WC-002', date: '2026-02-03', type: 'Outflow', category: 'Vendor Payment', description: 'Greenply Industries - Material Purchase', amount: 145000, reference: 'PAY-001' },
  { id: 'WC-003', date: '2026-02-05', type: 'Inflow', category: 'Customer Payment', description: 'Modern Homes - Advance Payment', amount: 90000, reference: 'REC-002' },
  { id: 'WC-004', date: '2026-02-08', type: 'Outflow', category: 'Labour Payment', description: 'Ramesh Contractors - Site Work', amount: 45000, reference: 'PAY-004' },
  { id: 'WC-005', date: '2026-02-10', type: 'Inflow', category: 'Customer Payment', description: 'Luxury Living - Advance Payment', amount: 162500, reference: 'REC-003' },
  { id: 'WC-006', date: '2026-02-11', type: 'Outflow', category: 'Operating Expense', description: 'Warehouse Rent - Mumbai', amount: 35000, reference: 'EXP-001' },
];
