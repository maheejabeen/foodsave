import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Icons } from './Icons';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ userRole = 'donor', isMobileOpen, onMobileClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();

  const menuConfig = {
    donor: [
      { path: '/donor/dashboard', label: 'Dashboard', Icon: Icons.Dashboard },
      { path: '/donor/donate', label: 'Donate Food', Icon: Icons.Gift },
      { path: '/donor/history', label: 'History', Icon: Icons.History },
      { path: '/donor/analytics', label: 'Analytics', Icon: Icons.Chart },
      { path: '/donor/settings', label: 'Settings', Icon: Icons.Settings },
    ],
    recipient: [
      { path: '/recipient/dashboard', label: 'Dashboard', Icon: Icons.Dashboard },
      { path: '/recipient/requests', label: 'Request Food', Icon: Icons.Food },
      { path: '/recipient/history', label: 'History', Icon: Icons.History },
      { path: '/recipient/settings', label: 'Settings', Icon: Icons.Settings },
    ],
    admin: [
      { path: '/admin/dashboard', label: 'Dashboard', Icon: Icons.Dashboard },
      { path: '/admin/users', label: 'Users', Icon: Icons.Users },
      { path: '/admin/donations', label: 'Donations', Icon: Icons.Gift },
      { path: '/admin/reports', label: 'Reports', Icon: Icons.Chart },
      { path: '/admin/logs', label: 'Activity Logs', Icon: Icons.Clipboard },
      { path: '/admin/settings', label: 'Settings', Icon: Icons.Settings },
    ],
    analyst: [
      { path: '/analyst/dashboard', label: 'Dashboard', Icon: Icons.Dashboard },
      { path: '/analyst/analytics', label: 'Analytics', Icon: Icons.Chart },
      { path: '/analyst/reports', label: 'Reports', Icon: Icons.Clipboard },
      { path: '/analyst/settings', label: 'Settings', Icon: Icons.Settings },
    ],
  };

  const menuItems = menuConfig[userRole] || menuConfig.donor;

  const handleLogout = () => {
    if (onMobileClose) onMobileClose();
    logout();
  };

  const SidebarContent = () => (
    <>
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-soft group-hover:shadow-medium transition-shadow">
              <span className="text-white font-bold text-lg">🍃</span>
            </div>
            <span className="font-bold text-lg text-text-primary">FoodSaver</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-muted transition-colors text-gray-600 hover:text-gray-900 hidden lg:block focus-ring"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <Icons.ChevronRight /> : <Icons.ChevronLeft />}
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
        {menuItems.map(({ path, label, Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              onClick={onMobileClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-medium shadow-soft'
                  : 'text-gray-700 hover:bg-muted hover:text-gray-900'
              }`}
            >
              <span className={`${isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-gray-700'}`}>
                <Icon />
              </span>
              {!collapsed && <span className="text-sm">{label}</span>}
              {isActive && !collapsed && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600"></span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border space-y-1">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-red-50 hover:text-error transition-colors group"
        >
          <span className="text-gray-500 group-hover:text-error">
            <Icons.Logout />
          </span>
          {!collapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`${
          collapsed ? 'w-20' : 'w-64'
        } hidden lg:flex flex-col min-h-screen bg-surface border-r border-border transition-all duration-300 sticky top-0`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fade-in"
            onClick={onMobileClose}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-64 bg-surface border-r border-border z-50 lg:hidden flex flex-col animate-slide-in">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2" onClick={onMobileClose}>
                <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-soft">
                  <span className="text-white font-bold text-lg">🍃</span>
                </div>
                <span className="font-bold text-lg text-text-primary">FoodSaver</span>
              </Link>
              <button
                onClick={onMobileClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors text-gray-600 hover:text-gray-900"
              >
                <Icons.Close />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
              {menuItems.map(({ path, label, Icon }) => {
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    onClick={onMobileClose}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-50 text-primary-700 font-medium shadow-soft'
                        : 'text-gray-700 hover:bg-muted hover:text-gray-900'
                    }`}
                  >
                    <Icon />
                    <span className="text-sm">{label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="p-3 border-t border-border space-y-1">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-red-50 hover:text-error transition-colors"
              >
                <Icons.Logout />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
};

export default Sidebar;
