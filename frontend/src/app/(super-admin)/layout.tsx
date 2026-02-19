import { SuperAdminSidebar } from '@/components/super-admin/SuperAdminSidebar';
import { SuperAdminMobileHeader } from '@/components/super-admin/SuperAdminMobileHeader';

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <SuperAdminSidebar />
      <div className="flex-1 flex flex-col md:ml-64">
        <SuperAdminMobileHeader />
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">{children}</main>
      </div>
    </div>
  );
}
