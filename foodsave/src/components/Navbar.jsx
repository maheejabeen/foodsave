import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import { Icons } from './Icons';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const getDashboardPath = () => {
    if (!user) return '/login';
    const roleRoutes = {
      donor: '/donor/dashboard',
      recipient: '/recipient/dashboard',
      admin: '/admin/dashboard',
      analyst: '/analyst/dashboard',
    };
    return roleRoutes[user.role] || '/donor/dashboard';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/70 shadow-soft transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-glow-primary group-hover:scale-105 transition-transform duration-300">
              <span className="text-white text-2xl">🍃</span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight block leading-tight">
                FoodSave<span className="text-emerald-600">.</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 block">
                Zero Food Waste
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <Link to="/" className="hover:text-emerald-600 transition-colors">
              Overview
            </Link>
            <Link to="/features/donate" className="hover:text-emerald-600 transition-colors">
              Donate Food
            </Link>
            <Link to="/features/request" className="hover:text-emerald-600 transition-colors">
              Request Food
            </Link>
            <Link to="/features/impact" className="hover:text-emerald-600 transition-colors">
              Impact & Carbon
            </Link>
            <Link to="/features/planet" className="hover:text-emerald-600 transition-colors">
              Mission
            </Link>
          </div>

          {/* Auth CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link to={getDashboardPath()}>
                <Button size="sm" icon={<Icons.Dashboard className="w-4 h-4" />}>
                  Go to {user.role?.toUpperCase()} Portal →
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm">
                    Get Started Free →
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors focus-ring"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <Icons.Close className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 px-5 py-5 space-y-3 animate-slide-down shadow-xl">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-slate-700 hover:text-emerald-600"
          >
            Overview
          </Link>
          <Link
            to="/features/donate"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-slate-700 hover:text-emerald-600"
          >
            Donate Food
          </Link>
          <Link
            to="/features/request"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-slate-700 hover:text-emerald-600"
          >
            Request Food
          </Link>
          <Link
            to="/features/impact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-slate-700 hover:text-emerald-600"
          >
            Impact & Carbon
          </Link>
          <Link
            to="/features/planet"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-slate-700 hover:text-emerald-600"
          >
            Mission
          </Link>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {user ? (
              <Link to={getDashboardPath()} onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full" size="md">
                  Go to {user.role} Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full" size="md">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full" size="md">
                    Get Started Free →
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
