import type { Metadata } from 'next';
import { UserManagementClient } from '@/components/super-admin/UserManagementClient';

export const metadata: Metadata = { title: 'User Management — Super Admin' };

export default function UsersPage() {
  return <UserManagementClient />;
}
