import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from './Icons';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Badge from './Badge';

const TopNavbar = ({ title, subtitle, userRole = 'User' }) => {
  const { user, logout, switchRole } = useAuth();
  const { info } = useToast();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const notifications = [
    {
      id: 1,
      title: 'New surplus batch listed nearby',
      desc: '45 meal packs from Grand Hotel available for claim.',
      time: 'Just now',
      tag: 'New Food',
      variant: 'success',
      icon: '🍱',
    },
    {
      id: 2,
      title: 'Logistics dispatched',
      desc: 'Courier Unit #4 en route to Hope Community Kitchen.',
      time: '12 min ago',
      tag: 'In Transit',
      variant: 'info',
      icon: '🚚',
    },
    {
      id: 3,
      title: 'Monthly Impact Certificate ready',
      desc: 'You diverted 970 kg of food this cycle.',
      time: '2 hours ago',
      tag: 'Milestone',
      variant: 'primary',
      icon: '🏆',
    },
  ];

  const rolePaths = {
    donor: '/donor/settings',
    recipient: '/recipient/settings',
    admin: '/admin/settings',
    analyst: '/analyst/settings',
  };

  const normalizedRole = (user?.role || userRole).toLowerCase();

  const roleColors = {
    donor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    recipient: 'bg-blue-50 text-blue-700 border-blue-200',
    admin: 'bg-purple-50 text-purple-700 border-purple-200',
    analyst: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-soft">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Title Area */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5">
            <h1 className="text-sm sm:text-lg font-extrabold text-slate-900 truncate tracking-tight">
              {title}
            </h1>
            <span className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize ${roleColors[normalizedRole] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
              {user?.role || userRole}
            </span>
          </div>
          {subtitle && (
            <p className="text-xs text-slate-500 truncate mt-0.5 hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search */}
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search records, foods, IDs…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  info(`Searching for "${searchQuery}" across platform...`);
                }
              }}
              className="w-44 lg:w-56 pl-9 pr-4 py-1.5 bg-slate-100/90 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:bg-white focus:w-64 transition-all duration-200"
            />
            <Icons.Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2 pointer-events-none" />
          </div>

          {/* Role Switcher */}
          <div className="hidden xl:flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200 gap-0.5 text-[11px] font-bold text-slate-600">
            <span className="px-2 text-slate-400 text-[10px]">Role:</span>
            {['donor', 'recipient', 'admin', 'analyst'].map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all ${
                  normalizedRole === r
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'hover:bg-white hover:text-emerald-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setShowNotifications((v) => !v);
                setShowProfile(false);
              }}
              className="relative p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus-ring"
              aria-label="View notifications"
            >
              <Icons.Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white animate-pulse" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/90 z-50 animate-slide-down overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-slate-900">Notifications</h3>
                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                      3 New
                    </span>
                  </div>
                  <button
                    onClick={() => info('All marked as read')}
                    className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto scrollbar-thin">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        info(n.desc, n.title);
                        setShowNotifications(false);
                      }}
                      className="p-4 hover:bg-emerald-50/40 cursor-pointer transition-colors flex items-start gap-3"
                    >
                      <span className="text-xl flex-shrink-0 mt-0.5">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-900 leading-tight">{n.title}</p>
                          <Badge variant={n.variant} size="xs">{n.tag}</Badge>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.desc}</p>
                        <span className="text-[10px] font-medium text-slate-400 mt-1 block">🕒 {n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setShowProfile((v) => !v);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors focus-ring"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white font-bold flex items-center justify-center text-sm shadow-soft">
                {user?.avatar || 'U'}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-xs font-bold text-slate-900 leading-tight">
                  {user?.name || 'User'}
                </p>
                <p className="text-[10px] text-slate-500 capitalize">{normalizedRole}</p>
              </div>
              <Icons.ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-60 bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/90 z-50 animate-slide-down overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/80">
                  <p className="font-bold text-sm text-slate-900 leading-tight">
                    {user?.name || 'User Profile'}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {user?.email || 'user@foodsave.org'}
                  </p>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-1">
                    🏢 {user?.organization || 'FoodSaver Network'}
                  </p>
                </div>

                <div className="p-2 space-y-0.5">
                  <button
                    onClick={() => {
                      setShowProfile(false);
                      navigate(rolePaths[normalizedRole] || '/donor/settings');
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <Icons.Settings className="w-4 h-4 text-slate-400" />
                    <span>Account Settings</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfile(false);
                      navigate('/');
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <Icons.Globe className="w-4 h-4 text-slate-400" />
                    <span>Public Homepage</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfile(false);
                      logout();
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Icons.Logout className="w-4 h-4 text-rose-500" />
                    <span>Sign Out</span>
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
