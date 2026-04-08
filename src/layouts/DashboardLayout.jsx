import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Icons } from '../components/Icons';
import AIChatButton from '../ai/AIChatButton';

const DashboardLayout = ({ userRole }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roleLabels = {
    admin: 'Admin',
    donor: 'Donor',
    recipient: 'Recipient',
    analyst: 'Analyst',
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        userRole={userRole} 
        isMobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden bg-surface border-b border-border px-4 h-16 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-gray-600 hover:text-gray-900"
          >
            <Icons.Menu />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-soft">
              <span className="text-white font-bold">🍃</span>
            </div>
            <span className="font-bold text-text-primary">FoodSaver</span>
          </div>
          <div className="w-10"></div>
        </div>

        <main className="flex-1 overflow-auto">
          <Outlet context={{ userRole: roleLabels[userRole] }} />
        </main>
      </div>

      <AIChatButton />
    </div>
  );
};

export default DashboardLayout;
