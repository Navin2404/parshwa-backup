import { ERPSidebar } from '@/components/layout/Sidebar/ERPSidebar';
import { ERPMobileHeader } from '@/components/layout/Header/ERPMobileHeader';
import { ERPBottomNav } from '@/components/layout/BottomNav/ERPBottomNav';

export default function ERPLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <ERPSidebar />
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0 md:ml-64">
        <ERPMobileHeader />
        {children}
      </main>
      <ERPBottomNav />
    </div>
  );
}
