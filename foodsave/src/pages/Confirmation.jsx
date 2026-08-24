import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { useAuth } from '../context/AuthContext';

const Confirmation = () => {
  const { user } = useAuth();
  const refId = `FS-REC-${Math.floor(100000 + Math.random() * 900000)}`;

  const getDashboardPath = () => {
    if (!user) return '/donor/dashboard';
    const roleRoutes = {
      donor: '/donor/dashboard',
      recipient: '/recipient/dashboard',
      admin: '/admin/dashboard',
      analyst: '/analyst/dashboard',
    };
    return roleRoutes[user.role] || '/donor/dashboard';
  };

  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial flex items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-lg text-center p-6 sm:p-9 shadow-2xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl animate-scale-in">
        {/* Animated Success Badge */}
        <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-primary text-white text-3xl font-black animate-pulse-soft">
          ✓
        </div>

        <Badge variant="success" size="sm" className="mb-3">
          Verification Confirmed
        </Badge>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          Submission Successful!
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-sm mx-auto leading-relaxed">
          Your food rescue record has been cryptographically cataloged into the platform and synchronized across local partners.
        </p>

        {/* Reference & Audit Details */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left mb-6 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Tracking Reference:</span>
            <span className="font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
              {refId}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Logistics Status:</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Routing to Matched Courier
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Automated ESG Certificate:</span>
            <span className="text-emerald-600 font-bold">Generated (Tax Deductible)</span>
          </div>
        </div>

        {/* Live Stepper Tracker Preview */}
        <div className="mb-8 px-2 text-left">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
            Fulfillment Timeline
          </p>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
            <div className="flex flex-col items-center gap-1">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</div>
              <span>Logged</span>
            </div>
            <div className="h-0.5 flex-1 bg-emerald-500 mx-2" />
            <div className="flex flex-col items-center gap-1">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</div>
              <span>Verified</span>
            </div>
            <div className="h-0.5 flex-1 bg-slate-200 mx-2" />
            <div className="flex flex-col items-center gap-1 text-slate-400">
              <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-xs">3</div>
              <span>Dispatched</span>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to={getDashboardPath()} className="flex-1">
            <Button className="w-full" size="lg">
              Return to Dashboard →
            </Button>
          </Link>
          <Link to="/" className="flex-1">
            <Button variant="outline" className="w-full" size="lg">
              Public Homepage
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Confirmation;
