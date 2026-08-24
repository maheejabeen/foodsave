import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icons } from './Icons';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ userRole = 'donor', isMobileOpen, onMobileClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout, switchRole } = useAuth();

  const menuConfig = {
    donor: [
      { path: '/donor/dashboard', label: 'Dashboard', Icon: Icons.Dashboard },
      { path: '/donor/donate', label: 'Donate Food', Icon: Icons.Gift, badge: 'New' },
      { path: '/donor/history', label: 'Donation Records', Icon: Icons.History },
      { path: '/donor/analytics', label: 'Impact Analytics', Icon: Icons.Chart },
      { path: '/donor/settings', label: 'Settings', Icon: Icons.Settings },
    ],
    recipient: [
      { path: '/recipient/dashboard', label: 'Surplus Marketplace', Icon: Icons.Food, badge: 'Live' },
      { path: '/recipient/requests', label: 'Request Food', Icon: Icons.Clipboard },
      { path: '/recipient/active-requests', label: 'My Claims', Icon: Icons.Truck },
      { path: '/recipient/history', label: 'Received History', Icon: Icons.History },
      { path: '/recipient/settings', label: 'Settings', Icon: Icons.Settings },
    ],
    admin: [
      { path: '/admin/dashboard', label: 'Admin Command', Icon: Icons.Dashboard },
      { path: '/admin/users', label: 'User Directory', Icon: Icons.Users },
      { path: '/admin/donations', label: 'Donation Queue', Icon: Icons.Gift },
      { path: '/admin/reports', label: 'ESG Reports', Icon: Icons.FileText },
      { path: '/admin/logs', label: 'Audit Logs', Icon: Icons.Clipboard },
      { path: '/admin/settings', label: 'System Settings', Icon: Icons.Settings },
    ],
    analyst: [
      { path: '/analyst/dashboard', label: 'Analytics Hub', Icon: Icons.Dashboard },
      { path: '/analyst/analytics', label: 'Supply vs Demand', Icon: Icons.Chart },
      { path: '/analyst/reports', label: 'Dataset Exporter', Icon: Icons.FileText },
      { path: '/analyst/settings', label: 'Preferences', Icon: Icons.Settings },
    ],
  };

  const normalizedRole = userRole?.toLowerCase() || 'donor';
  const menuItems = menuConfig[normalizedRole] || menuConfig.donor;

  const roleTheme = {
    donor: { badge: 'Donor Hub', color: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' },
    recipient: { badge: 'Recipient Hub', color: 'bg-blue-500/10 text-blue-700 border-blue-500/20' },
    admin: { badge: 'Admin Portal', color: 'bg-purple-500/10 text-purple-700 border-purple-500/20' },
    analyst: { badge: 'Analyst Portal', color: 'bg-amber-500/10 text-amber-700 border-amber-500/20' },
  }[normalizedRole] || { badge: 'Portal', color: 'bg-slate-100 text-slate-700 border-slate-200' };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80 shadow-soft">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between min-h-[64px]">
        {!collapsed ? (
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-xl flex items-center justify-center shadow-glow-primary group-hover:scale-105 transition-transform flex-shrink-0">
              <span className="text-white text-lg">🍃</span>
            </div>
            <div>
              <span className="font-extrabold text-base text-slate-900 tracking-tight block leading-tight">
                FoodSave<span className="text-emerald-600">.</span>
              </span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${roleTheme.color}`}>
                {roleTheme.badge}
              </span>
            </div>
          </Link>
        ) : (
          <Link to="/" className="mx-auto">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-xl flex items-center justify-center shadow-glow-primary">
              <span className="text-white text-lg">🍃</span>
            </div>
          </Link>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors hidden lg:block focus-ring"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <Icons.ChevronRight className="w-4 h-4" /> : <Icons.ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Quick Switcher */}
      {!collapsed && (
        <div className="px-3 py-2.5 bg-slate-50/80 border-b border-slate-100">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Switch Role
          </p>
          <div className="grid grid-cols-4 gap-1">
            {['donor', 'recipient', 'admin', 'analyst'].map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={`text-[10px] font-bold py-1 px-1 rounded-lg capitalize transition-all ${
                  normalizedRole === r
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                {r === 'recipient' ? 'Recip' : r}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
        {menuItems.map(({ path, label, Icon, badge }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              onClick={onMobileClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                isActive
                  ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/60'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium'
              }`}
            >
              <span
                className={`transition-colors duration-200 flex-shrink-0 ${
                  isActive ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-600'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
              </span>
              {!collapsed && <span className="text-xs truncate">{label}</span>}
              {!collapsed && badge && (
                <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500 text-white animate-pulse">
                  {badge}
                </span>
              )}
              {isActive && (
                <div className="absolute right-0 top-2 bottom-2 w-0.5 bg-emerald-600 rounded-l-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Info & Logout Footer */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50 space-y-2">
        {!collapsed && user && (
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white font-bold flex items-center justify-center text-xs shadow-soft flex-shrink-0">
              {user.avatar || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-900 truncate leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{user.organization || user.email}</p>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors group font-medium text-xs"
        >
          <span className="text-slate-400 group-hover:text-rose-600 flex-shrink-0">
            <Icons.Logout className="w-4 h-4" />
          </span>
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`${
          collapsed ? 'w-[72px]' : 'w-60'
        } hidden lg:flex flex-col min-h-screen sticky top-0 transition-all duration-300 z-30`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
            onClick={onMobileClose}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-64 z-50 lg:hidden flex flex-col animate-slide-in">
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
};

export default Sidebar;
