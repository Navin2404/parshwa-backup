import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  Package, 
  FileText, 
  Truck, 
  HardHat, 
  CreditCard, 
  TrendingUp,
  Menu
} from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface BottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  userRole: string;
}

export function BottomNav({ currentView, setCurrentView, userRole }: BottomNavProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const mainMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'payments', label: 'Payments', icon: CreditCard },
  ];

  const allMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Order Management', icon: ShoppingCart },
    { id: 'vendors', label: 'Vendor Database', icon: Users },
    { id: 'inventory', label: 'Inventory Tracking', icon: Package },
    { id: 'invoicing', label: 'Invoicing & Delivery', icon: FileText },
    { id: 'logistics', label: 'Logistics & Tracking', icon: Truck },
    { id: 'labour', label: 'Labour Tracking', icon: HardHat },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'capital', label: 'Working Capital', icon: TrendingUp },
  ];

  const handleNavClick = (id: string) => {
    setCurrentView(id);
    setSheetOpen(false);
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-bottom">
      <div className="grid grid-cols-5 h-16">
        {mainMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}

        {/* More Menu */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <button className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              <Menu className="h-5 w-5" />
              <span className="text-xs font-medium">More</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>All Modules</SheetTitle>
              <div className="text-sm text-gray-500">Role: {userRole}</div>
            </SheetHeader>
            <Separator className="my-4" />
            <div className="grid grid-cols-2 gap-3 mt-4">
              {allMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 border-2 border-blue-200' 
                        : 'bg-gray-50 text-gray-700 border-2 border-transparent hover:border-gray-200'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-xs font-medium text-center leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
