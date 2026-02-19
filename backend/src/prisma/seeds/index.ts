import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // Create Super Admin (system-level, separate panel)
  const superAdminPassword = await bcrypt.hash('SuperAdmin@123', 12);
  await prisma.user.upsert({
    where: { email: 'superadmin@parshwaply.com' },
    update: {},
    create: {
      email: 'superadmin@parshwaply.com',
      password: superAdminPassword,
      role: UserRole.SUPER_ADMIN,
      profile: {
        create: {
          firstName: 'Super',
          lastName: 'Admin',
          designation: 'System Administrator',
        },
      },
    },
  });

  // Create Admin user
  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@parshwaply.com' },
    update: {},
    create: {
      email: 'admin@parshwaply.com',
      password: adminPassword,
      role: UserRole.ADMIN,
      profile: {
        create: {
          firstName: 'System',
          lastName: 'Admin',
          designation: 'Administrator',
        },
      },
    },
  });

  // Create Management user
  const mgmtPassword = await bcrypt.hash('Mgmt@123', 12);
  await prisma.user.upsert({
    where: { email: 'management@parshwaply.com' },
    update: {},
    create: {
      email: 'management@parshwaply.com',
      password: mgmtPassword,
      role: UserRole.MANAGEMENT,
      profile: {
        create: {
          firstName: 'Parshwa',
          lastName: 'Owner',
          designation: 'Director',
        },
      },
    },
  });

  // Create Sales user
  const salesPassword = await bcrypt.hash('Sales@123', 12);
  await prisma.user.upsert({
    where: { email: 'sales@parshwaply.com' },
    update: {},
    create: {
      email: 'sales@parshwaply.com',
      password: salesPassword,
      role: UserRole.SALES,
      profile: {
        create: {
          firstName: 'Sales',
          lastName: 'Executive',
          designation: 'Sales Executive',
        },
      },
    },
  });

  // Create Operations user
  const opsPassword = await bcrypt.hash('Ops@123', 12);
  await prisma.user.upsert({
    where: { email: 'operations@parshwaply.com' },
    update: {},
    create: {
      email: 'operations@parshwaply.com',
      password: opsPassword,
      role: UserRole.OPERATIONS,
      profile: {
        create: {
          firstName: 'Operations',
          lastName: 'Manager',
          designation: 'Operations Manager',
        },
      },
    },
  });

  console.log('✅ Seed complete!');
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
