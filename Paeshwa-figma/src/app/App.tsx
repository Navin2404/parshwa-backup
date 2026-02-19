import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { OrderManagement } from './components/OrderManagement';
import { VendorManagement } from './components/VendorManagement';
import { InventoryTracking } from './components/InventoryTracking';
import { InvoicingDelivery } from './components/InvoicingDelivery';
import { LogisticsTracking } from './components/LogisticsTracking';
import { LabourTracking } from './components/LabourTracking';
import { PaymentManagement } from './components/PaymentManagement';
import { WorkingCapital } from './components/WorkingCapital';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [userRole, setUserRole] = useState('Management');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setShowLogin(false);
  };

  const handleGetStarted = () => {
    setShowLogin(true);
  };

  const handleBackToLanding = () => {
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLogin(false);
    setCurrentView('dashboard');
  };

  // Show landing page if not authenticated and not on login page
  if (!isAuthenticated && !showLogin) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  // Show login page
  if (!isAuthenticated && showLogin) {
    return <LoginPage onLogin={handleLogin} onBack={handleBackToLanding} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userRole={userRole} />;
      case 'orders':
        return <OrderManagement />;
      case 'vendors':
        return <VendorManagement />;
      case 'inventory':
        return <InventoryTracking />;
      case 'invoicing':
        return <InvoicingDelivery />;
      case 'logistics':
        return <LogisticsTracking />;
      case 'labour':
        return <LabourTracking />;
      case 'payments':
        return <PaymentManagement />;
      case 'capital':
        return <WorkingCapital />;
      default:
        return <Dashboard userRole={userRole} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        userRole={userRole}
        setUserRole={setUserRole}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        {/* Mobile Header */}
        <MobileHeader userRole={userRole} onLogout={handleLogout} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      {/* Mobile Bottom Navigation */}
      <BottomNav 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        userRole={userRole}
      />
      
      <Toaster />
    </div>
  );
}