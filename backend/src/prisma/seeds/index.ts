import {
  PrismaClient,
  UserRole,
  ProductCategory,
  VendorStatus,
  OrderStatus,
  PaymentStatus,
  DeliveryType,
  MovementType,
} from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // ─────────────────────────────────────────────
  // Users
  // ─────────────────────────────────────────────

  const superAdminPassword = await bcrypt.hash('SuperAdmin@123', 12);
  await prisma.user.upsert({
    where: { email: 'superadmin@parshwaply.com' },
    update: {},
    create: {
      email: 'superadmin@parshwaply.com',
      password: superAdminPassword,
      role: UserRole.SUPER_ADMIN,
      profile: {
        create: { firstName: 'Super', lastName: 'Admin', designation: 'System Administrator' },
      },
    },
  });

  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@parshwaply.com' },
    update: {},
    create: {
      email: 'admin@parshwaply.com',
      password: adminPassword,
      role: UserRole.ADMIN,
      profile: {
        create: { firstName: 'System', lastName: 'Admin', designation: 'Administrator' },
      },
    },
  });

  const mgmtPassword = await bcrypt.hash('Mgmt@123', 12);
  await prisma.user.upsert({
    where: { email: 'management@parshwaply.com' },
    update: {},
    create: {
      email: 'management@parshwaply.com',
      password: mgmtPassword,
      role: UserRole.MANAGEMENT,
      profile: {
        create: { firstName: 'Parshwa', lastName: 'Owner', designation: 'Director' },
      },
    },
  });

  const salesPassword = await bcrypt.hash('Sales@123', 12);
  const salesUser = await prisma.user.upsert({
    where: { email: 'sales@parshwaply.com' },
    update: {},
    create: {
      email: 'sales@parshwaply.com',
      password: salesPassword,
      role: UserRole.SALES,
      profile: {
        create: { firstName: 'Sales', lastName: 'Executive', designation: 'Sales Executive' },
      },
    },
  });

  const opsPassword = await bcrypt.hash('Ops@123', 12);
  await prisma.user.upsert({
    where: { email: 'operations@parshwaply.com' },
    update: {},
    create: {
      email: 'operations@parshwaply.com',
      password: opsPassword,
      role: UserRole.OPERATIONS,
      profile: {
        create: { firstName: 'Operations', lastName: 'Manager', designation: 'Operations Manager' },
      },
    },
  });

  console.log('✅ Users seeded');

  // ─────────────────────────────────────────────
  // Customers
  // ─────────────────────────────────────────────

  const customersData = [
    { name: 'Rajesh Patel', company: 'Elegant Interiors', email: 'rajesh@elegantinteriors.in', phone: '9876543210', address: '23 MG Road, Navrangpura', city: 'Ahmedabad', gstNumber: '24AABCE1234F1Z5', creditLimit: 500000 },
    { name: 'Priya Sharma', company: 'Modern Homes Design', email: 'priya@modernhomes.in', phone: '9876543211', address: '45 CG Road, Prahladnagar', city: 'Ahmedabad', gstNumber: '24AABCE5678G2Z3', creditLimit: 300000 },
    { name: 'Vikram Singh', company: 'Luxury Living Spaces', email: 'vikram@luxuryliving.in', phone: '9876543212', address: '12 SG Highway', city: 'Ahmedabad', gstNumber: '24AABCE9012H3Z1', creditLimit: 750000 },
    { name: 'Meera Joshi', company: 'Royal Decor Studio', email: 'meera@royaldecor.in', phone: '9876543213', address: '78 Law Garden Road', city: 'Ahmedabad', gstNumber: '24AABCE3456I4Z9', creditLimit: 200000 },
    { name: 'Arjun Mehta', company: 'Urban Spaces Pvt Ltd', email: 'arjun@urbanspaces.in', phone: '9876543214', address: '56 Satellite Road', city: 'Ahmedabad', gstNumber: '24AABCE7890J5Z7', creditLimit: 1000000 },
  ];

  const customers: Awaited<ReturnType<typeof prisma.customer.upsert>>[] = [];
  for (const c of customersData) {
    const customer = await prisma.customer.upsert({
      where: { id: customers.length + 1 },
      update: {},
      create: c,
    });
    customers.push(customer);
  }

  console.log('✅ Customers seeded');

  // ─────────────────────────────────────────────
  // Vendors
  // ─────────────────────────────────────────────

  const vendorsData = [
    { name: 'Greenply Industries', contactPerson: 'Amit Kumar', email: 'sales@greenply.com', phone: '9800000001', address: 'Plot 45, GIDC', city: 'Ahmedabad', gstNumber: '24AABCG1234K1Z5', bankName: 'HDFC Bank', bankAccount: '50200012345678', bankIfsc: 'HDFC0001234', rating: 4.5, status: VendorStatus.ACTIVE },
    { name: 'Century Plyboards', contactPerson: 'Sunil Verma', email: 'orders@centuryply.com', phone: '9800000002', address: 'Phase 2, Industrial Area', city: 'Kolkata', gstNumber: '19AABCC5678L2Z3', bankName: 'ICICI Bank', bankAccount: '60200023456789', bankIfsc: 'ICIC0002345', rating: 4.2, status: VendorStatus.ACTIVE },
    { name: 'Saint-Gobain Glass', contactPerson: 'Pierre Martin', email: 'india@saint-gobain.com', phone: '9800000003', address: 'Sriperumbudur Highway', city: 'Chennai', gstNumber: '33AABCS9012M3Z1', bankName: 'SBI', bankAccount: '30200034567890', bankIfsc: 'SBIN0003456', rating: 4.8, status: VendorStatus.ACTIVE },
    { name: 'AGL Tiles & Glass', contactPerson: 'Dharmesh Shah', email: 'supply@agltiles.com', phone: '9800000004', address: '8th km, Morbi Highway', city: 'Morbi', gstNumber: '24AABCA3456N4Z9', bankName: 'Axis Bank', bankAccount: '91200045678901', bankIfsc: 'UTIB0004567', rating: 3.9, status: VendorStatus.ACTIVE },
    { name: 'Merino Industries', contactPerson: 'Ravi Agarwal', email: 'contact@merino.com', phone: '9800000005', address: 'Sector 18, Industrial Zone', city: 'Delhi', gstNumber: '07AABCM7890O5Z7', bankName: 'Kotak Bank', bankAccount: '41200056789012', bankIfsc: 'KKBK0005678', rating: 4.1, status: VendorStatus.ACTIVE },
  ];

  const vendors: Awaited<ReturnType<typeof prisma.vendor.upsert>>[] = [];
  for (const v of vendorsData) {
    const vendor = await prisma.vendor.upsert({
      where: { id: vendors.length + 1 },
      update: {},
      create: v,
    });
    vendors.push(vendor);
  }

  console.log('✅ Vendors seeded');

  // ─────────────────────────────────────────────
  // Products
  // ─────────────────────────────────────────────

  const productsData = [
    { name: 'Greenply BWR Plywood 18mm', sku: 'PLY-GRN-BWR-18', category: ProductCategory.PLYWOOD, brand: 'Greenply', unit: 'sheets', mrp: 2800, sellingPrice: 2450, costPrice: 2100, minStock: 20, currentStock: 85, vendorId: vendors[0].id },
    { name: 'Century MR Grade Plywood 12mm', sku: 'PLY-CNT-MR-12', category: ProductCategory.PLYWOOD, brand: 'Century', unit: 'sheets', mrp: 1800, sellingPrice: 1550, costPrice: 1300, minStock: 25, currentStock: 120, vendorId: vendors[1].id },
    { name: 'Saint-Gobain Tempered Glass 10mm', sku: 'GLS-SG-TMP-10', category: ProductCategory.GLASS, brand: 'Saint-Gobain', unit: 'sqft', mrp: 350, sellingPrice: 290, costPrice: 220, minStock: 100, currentStock: 450, vendorId: vendors[2].id },
    { name: 'AGL Reflective Glass 6mm', sku: 'GLS-AGL-REF-6', category: ProductCategory.GLASS, brand: 'AGL', unit: 'sqft', mrp: 280, sellingPrice: 230, costPrice: 175, minStock: 80, currentStock: 15, vendorId: vendors[3].id },
    { name: 'Merino Natural Veneer Teak', sku: 'VNR-MRN-TEAK', category: ProductCategory.VENEER, brand: 'Merino', unit: 'sqft', mrp: 180, sellingPrice: 150, costPrice: 110, minStock: 200, currentStock: 350, vendorId: vendors[4].id },
    { name: 'Greenply Decorative Laminate', sku: 'LAM-GRN-DEC-01', category: ProductCategory.LAMINATE, brand: 'Greenply', unit: 'sheets', mrp: 1200, sellingPrice: 980, costPrice: 780, minStock: 30, currentStock: 8, vendorId: vendors[0].id },
  ];

  const products = [];
  for (const p of productsData) {
    const product = await prisma.product.upsert({
      where: { sku: p.sku },
      update: {},
      create: p,
    });
    products.push(product);
  }

  console.log('✅ Products seeded');

  // ─────────────────────────────────────────────
  // Orders with Items
  // ─────────────────────────────────────────────

  const ordersData = [
    {
      orderNumber: 'PPG-ORD-001',
      status: OrderStatus.DELIVERED,
      paymentStatus: PaymentStatus.PAID,
      customerId: customers[0].id,
      subtotal: 36750,
      taxAmount: 6615,
      totalAmount: 43365,
      paidAmount: 43365,
      deliveryType: DeliveryType.IN_HOUSE,
      deliveryAddress: '23 MG Road, Navrangpura, Ahmedabad',
      deliveredAt: new Date('2025-12-15'),
      createdById: salesUser.id,
      items: [
        { productId: products[0].id, quantity: 10, unitPrice: 2450, total: 24500 },
        { productId: products[4].id, quantity: 50, unitPrice: 150, total: 7500 },
        { productId: products[5].id, quantity: 5, unitPrice: 980, total: 4900 },
      ],
    },
    {
      orderNumber: 'PPG-ORD-002',
      status: OrderStatus.IN_PRODUCTION,
      paymentStatus: PaymentStatus.PARTIAL,
      customerId: customers[1].id,
      subtotal: 29000,
      taxAmount: 5220,
      totalAmount: 34220,
      paidAmount: 17000,
      deliveryType: DeliveryType.IN_HOUSE,
      deliveryAddress: '45 CG Road, Prahladnagar, Ahmedabad',
      deliveryDate: new Date('2026-03-10'),
      createdById: salesUser.id,
      items: [
        { productId: products[2].id, quantity: 100, unitPrice: 290, total: 29000 },
      ],
    },
    {
      orderNumber: 'PPG-ORD-003',
      status: OrderStatus.PROFORMA_INVOICE,
      paymentStatus: PaymentStatus.PENDING,
      customerId: customers[2].id,
      subtotal: 57500,
      taxAmount: 10350,
      totalAmount: 67850,
      paidAmount: 0,
      deliveryType: DeliveryType.SELF_PICKUP,
      createdById: admin.id,
      items: [
        { productId: products[0].id, quantity: 15, unitPrice: 2450, total: 36750 },
        { productId: products[1].id, quantity: 10, unitPrice: 1550, total: 15500 },
        { productId: products[5].id, quantity: 5, unitPrice: 980, total: 4900 },
      ],
    },
    {
      orderNumber: 'PPG-ORD-004',
      status: OrderStatus.DISPATCHED,
      paymentStatus: PaymentStatus.PAID,
      customerId: customers[3].id,
      subtotal: 11500,
      taxAmount: 2070,
      totalAmount: 13570,
      paidAmount: 13570,
      deliveryType: DeliveryType.VENDOR_MANAGED,
      deliveryAddress: '78 Law Garden Road, Ahmedabad',
      deliveryDate: new Date('2026-02-20'),
      createdById: salesUser.id,
      items: [
        { productId: products[3].id, quantity: 50, unitPrice: 230, total: 11500 },
      ],
    },
    {
      orderNumber: 'PPG-ORD-005',
      status: OrderStatus.ENQUIRY,
      paymentStatus: PaymentStatus.PENDING,
      customerId: customers[4].id,
      subtotal: 78400,
      taxAmount: 14112,
      totalAmount: 92512,
      paidAmount: 0,
      deliveryType: DeliveryType.IN_HOUSE,
      deliveryAddress: '56 Satellite Road, Ahmedabad',
      notes: 'Large project - 3 floors office interior',
      createdById: admin.id,
      items: [
        { productId: products[0].id, quantity: 20, unitPrice: 2450, total: 49000 },
        { productId: products[2].id, quantity: 100, unitPrice: 290, total: 29000 },
      ],
    },
  ];

  for (const orderData of ordersData) {
    const { items, ...order } = orderData;
    const existingOrder = await prisma.order.findUnique({ where: { orderNumber: order.orderNumber } });
    if (!existingOrder) {
      await prisma.order.create({
        data: {
          ...order,
          items: { create: items },
        },
      });
    }
  }

  console.log('✅ Orders seeded');

  // ─────────────────────────────────────────────
  // Invoices
  // ─────────────────────────────────────────────

  const order1 = await prisma.order.findUnique({ where: { orderNumber: 'PPG-ORD-001' } });
  const order2 = await prisma.order.findUnique({ where: { orderNumber: 'PPG-ORD-002' } });
  const order4 = await prisma.order.findUnique({ where: { orderNumber: 'PPG-ORD-004' } });

  if (order1) {
    await prisma.invoice.upsert({
      where: { invoiceNumber: 'PPG-INV-001' },
      update: {},
      create: { invoiceNumber: 'PPG-INV-001', orderId: order1.id, amount: 43365, dueDate: new Date('2026-01-15'), paymentStatus: PaymentStatus.PAID },
    });
  }
  if (order2) {
    await prisma.invoice.upsert({
      where: { invoiceNumber: 'PPG-INV-002' },
      update: {},
      create: { invoiceNumber: 'PPG-INV-002', orderId: order2.id, amount: 34220, dueDate: new Date('2026-03-01'), paymentStatus: PaymentStatus.PARTIAL, notes: 'Advance payment received' },
    });
  }
  if (order4) {
    await prisma.invoice.upsert({
      where: { invoiceNumber: 'PPG-INV-003' },
      update: {},
      create: { invoiceNumber: 'PPG-INV-003', orderId: order4.id, amount: 13570, dueDate: new Date('2026-02-28'), paymentStatus: PaymentStatus.PAID },
    });
  }

  console.log('✅ Invoices seeded');

  // ─────────────────────────────────────────────
  // Payables
  // ─────────────────────────────────────────────

  const payablesData = [
    { vendorId: vendors[0].id, description: 'Greenply BWR Plywood - Jan 2026 bulk order', amount: 84000, paidAmount: 84000, dueDate: new Date('2026-02-01'), paymentStatus: PaymentStatus.PAID, reference: 'PO-GRN-2026-001' },
    { vendorId: vendors[1].id, description: 'Century MR Plywood - Feb supply', amount: 52000, paidAmount: 26000, dueDate: new Date('2026-02-15'), paymentStatus: PaymentStatus.PARTIAL, reference: 'PO-CNT-2026-002' },
    { vendorId: vendors[2].id, description: 'Saint-Gobain Tempered Glass - Q1 order', amount: 110000, paidAmount: 0, dueDate: new Date('2026-03-15'), paymentStatus: PaymentStatus.PENDING, reference: 'PO-SG-2026-003' },
    { vendorId: vendors[3].id, description: 'AGL Reflective Glass - Emergency restock', amount: 35000, paidAmount: 0, dueDate: new Date('2026-01-31'), paymentStatus: PaymentStatus.OVERDUE, reference: 'PO-AGL-2026-004' },
  ];

  for (const p of payablesData) {
    const existing = await prisma.payable.findFirst({ where: { reference: p.reference } });
    if (!existing) {
      await prisma.payable.create({ data: p });
    }
  }

  console.log('✅ Payables seeded');

  // ─────────────────────────────────────────────
  // Inventory Movements
  // ─────────────────────────────────────────────

  const movementsData = [
    { type: MovementType.IN, quantity: 100, note: 'Initial stock from Greenply', reference: 'PO-GRN-2026-001', productId: products[0].id },
    { type: MovementType.IN, quantity: 150, note: 'Initial stock from Century', reference: 'PO-CNT-2026-002', productId: products[1].id },
    { type: MovementType.IN, quantity: 500, note: 'Q1 order from Saint-Gobain', reference: 'PO-SG-2026-003', productId: products[2].id },
    { type: MovementType.OUT, quantity: 10, note: 'Order PPG-ORD-001 - Greenply BWR', reference: 'PPG-ORD-001', productId: products[0].id },
    { type: MovementType.OUT, quantity: 50, note: 'Order PPG-ORD-001 - Merino Veneer', reference: 'PPG-ORD-001', productId: products[4].id },
    { type: MovementType.OUT, quantity: 5, note: 'Order PPG-ORD-001 - Decorative Laminate', reference: 'PPG-ORD-001', productId: products[5].id },
    { type: MovementType.OUT, quantity: 50, note: 'Order PPG-ORD-004 - AGL Reflective', reference: 'PPG-ORD-004', productId: products[3].id },
  ];

  for (const m of movementsData) {
    const existing = await prisma.inventoryMovement.findFirst({
      where: { reference: m.reference, productId: m.productId, type: m.type },
    });
    if (!existing) {
      await prisma.inventoryMovement.create({ data: m });
    }
  }

  console.log('✅ Inventory movements seeded');

  // ─────────────────────────────────────────────
  // Done
  // ─────────────────────────────────────────────

  console.log('\n✅ Seed complete!');
  console.log('\n📋 Default Credentials:');
  console.log('Super Admin: superadmin@parshwaply.com  / SuperAdmin@123');
  console.log('Admin:       admin@parshwaply.com       / Admin@123');
  console.log('Management:  management@parshwaply.com  / Mgmt@123');
  console.log('Sales:       sales@parshwaply.com       / Sales@123');
  console.log('Operations:  operations@parshwaply.com  / Ops@123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
