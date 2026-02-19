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
  Settings,
  LogOut
} from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  userRole: string;
  setUserRole: (role: string) => void;
  onLogout?: () => void;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export function Sidebar({ currentView, setCurrentView, userRole, setUserRole, onLogout, isOpen, setIsOpen }: SidebarProps) {
  const menuItems = [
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

  const roles = ['Management', 'Sales', 'Operations'];

  return (
    <div className={`${isOpen ? 'fixed inset-y-0 left-0 z-50' : 'hidden'} md:block w-64 bg-white border-r border-gray-200 flex flex-col h-screen`}>
      <div className="p-6">
        <h1 className="font-bold text-xl text-blue-600">Parshwa</h1>
        <p className="text-sm text-gray-500">Ply & Glass Management</p>
      </div>
      
      <Separator />
      
      <div className="px-4 py-3">
        <label className="text-xs text-gray-500 uppercase tracking-wide">Current Role</label>
        <select 
          value={userRole}
          onChange={(e) => setUserRole(e.target.value)}
          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
        >
          {roles.map(role => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </div>

      <Separator />
      
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentView === item.id ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setCurrentView(item.id)}
              >
                <Icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </ScrollArea>

      <Separator />
      
      <div className="p-3 space-y-1">
        <Button variant="ghost" className="w-full justify-start">
          <Settings className="mr-2 h-4 w-4" />
          Settings
        </Button>
        <Button variant="ghost" className="w-full justify-start text-red-600" onClick={onLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}