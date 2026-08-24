import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Icons } from '../components/Icons';
import AIChatButton from '../ai/AIChatButton';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = ({ userRole }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const activeRole = user?.role || userRole || 'donor';

  return (
    <div className="flex min-h-screen bg-slate-50/80 bg-mesh-radial">
      {/* Role-Aware Sidebar */}
      <Sidebar
        userRole={activeRole}
        isMobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header Bar */}
        <div className="lg:hidden bg-white/90 backdrop-blur-xl border-b border-slate-200 px-4 h-16 flex items-center justify-between sticky top-0 z-30 shadow-soft">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600 focus-ring"
            aria-label="Open menu"
          >
            <Icons.Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-xl flex items-center justify-center shadow-soft">
              <span className="text-white text-base">🍃</span>
            </div>
            <span className="font-extrabold text-base text-slate-900 tracking-tight">
              FoodSave<span className="text-emerald-600">.</span>
            </span>
          </Link>

          <div className="w-8" />
        </div>

        {/* Dynamic Outlet Context */}
        <main className="flex-1 overflow-x-hidden">
          <Outlet context={{ userRole: activeRole }} />
        </main>
      </div>

      {/* Floating Smart AI Assistant Button */}
      <AIChatButton />
    </div>
  );
};

export default DashboardLayout;
