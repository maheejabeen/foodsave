import { useState } from 'react';
import { Icons } from './Icons';

const TopNavbar = ({ title, subtitle, userRole = 'User' }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="bg-surface border-b border-border sticky top-0 z-40 backdrop-blur-sm bg-white/95">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
          {subtitle && <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors focus-ring">
            <Icons.Search />
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors focus-ring"
            >
              <Icons.Bell />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-large border border-border animate-slide-down">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-text-primary">Notifications</h3>
                </div>
                <div className="p-2 max-h-96 overflow-y-auto">
                  <div className="p-3 hover:bg-muted rounded-lg cursor-pointer transition-colors">
                    <p className="text-sm font-medium text-text-primary">New donation request</p>
                    <p className="text-xs text-text-secondary mt-1">2 minutes ago</p>
                  </div>
                  <div className="p-3 hover:bg-muted rounded-lg cursor-pointer transition-colors">
                    <p className="text-sm font-medium text-text-primary">Delivery completed</p>
                    <p className="text-xs text-text-secondary mt-1">1 hour ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button 
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 p-1.5 pr-3 hover:bg-gray-100 rounded-lg transition-colors focus-ring"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                {userRole.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-text-primary hidden sm:block">{userRole}</span>
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-large border border-border animate-slide-down">
                <div className="p-3 border-b border-border">
                  <p className="font-semibold text-text-primary">{userRole} Account</p>
                  <p className="text-xs text-text-secondary mt-0.5">user@foodsaver.com</p>
                </div>
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-muted rounded-lg transition-colors">
                    Profile Settings
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-muted rounded-lg transition-colors">
                    Preferences
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-error hover:bg-red-50 rounded-lg transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
