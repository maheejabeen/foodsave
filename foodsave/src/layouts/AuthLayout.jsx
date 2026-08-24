import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <header className="p-4 sm:p-6 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-2xl flex items-center justify-center shadow-glow-primary group-hover:scale-105 transition-transform">
            <span className="text-white text-xl">🍃</span>
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-900 tracking-tight block leading-tight">
              FoodSave<span className="text-emerald-600">.</span>
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Zero Waste Platform
            </span>
          </div>
        </Link>

        <Link
          to="/"
          className="text-xs font-bold text-slate-600 hover:text-emerald-600 bg-white/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-200 shadow-soft transition-all"
        >
          ← Back to Homepage
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-xs text-slate-400">
        © 2024 FoodSaver AI Engine. Enterprise Food Waste Reduction Platform.
      </footer>
    </div>
  );
};

export default AuthLayout;
