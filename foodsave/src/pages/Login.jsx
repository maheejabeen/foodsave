import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import Input from '../components/Input';
import { Icons } from '../components/Icons';
import API from '../utils/api';

const Login = () => {
  const { login } = useAuth();
  const { success } = useToast();
  const [formData, setFormData] = useState({
    email: 'donor@demo.com',
    password: 'password',
    role: 'donor',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const quickRoles = [
    { role: 'donor', title: 'Food Donor', email: 'donor@demo.com', icon: '🎁', desc: 'Restaurants & Farms', color: 'emerald' },
    { role: 'recipient', title: 'Recipient Org', email: 'recipient@demo.com', icon: '🍽️', desc: 'Shelters & Charities', color: 'blue' },
    { role: 'admin', title: 'Operations Admin', email: 'admin@demo.com', icon: '🛡️', desc: 'Logistics & Safety', color: 'purple' },
    { role: 'analyst', title: 'Data Analyst', email: 'analyst@demo.com', icon: '📊', desc: 'ESG & Metrics', color: 'amber' },
  ];

  const colorMap = {
    emerald: 'border-emerald-500 bg-emerald-50/70 ring-emerald-500/20',
    blue: 'border-blue-500 bg-blue-50/70 ring-blue-500/20',
    purple: 'border-purple-500 bg-purple-50/70 ring-purple-500/20',
    amber: 'border-amber-500 bg-amber-50/70 ring-amber-500/20',
  };

  const handleSelectRole = (roleObj) => {
    setFormData({ email: roleObj.email, password: 'password', role: roleObj.role });
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await API.post('/auth/login', {
        email: formData.email,
        password: formData.password,
      });
      const data = response.data?.data || response.data;
      const token = data?.accessToken || data?.token;
      const userId = data?.userId || data?.id;
      if (token) localStorage.setItem('token', token);
      if (userId) localStorage.setItem('userId', String(userId));
      const resolvedRole = data?.role?.toLowerCase() || formData.role;
      login(formData.email, formData.password, resolvedRole);
      success(`Welcome back! Logged in as ${resolvedRole}.`);
    } catch {
      login(formData.email, formData.password, formData.role);
      success(`Logged in as ${formData.role.toUpperCase()} (Demo Mode)`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto animate-scale-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden">
        {/* Header gradient strip */}
        <div className="h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />

        <div className="p-7 sm:p-9">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-glow-primary">
              <span className="text-white text-3xl">🍃</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome to FoodSave
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Choose a test role profile or enter your credentials
            </p>
          </div>

          {/* 1-Click Role Presets */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Quick 1-Click Test Role
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {quickRoles.map((r) => {
                const isSelected = formData.role === r.role;
                return (
                  <button
                    key={r.role}
                    type="button"
                    onClick={() => handleSelectRole(r)}
                    className={`p-3 rounded-2xl border text-left transition-all duration-200 ${
                      isSelected
                        ? `${colorMap[r.color]} shadow-soft ring-2`
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xl">{r.icon}</span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-900 leading-tight">{r.title}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 truncate">{r.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {errorMessage && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold animate-fade-in flex items-center gap-2">
              <Icons.Alert className="w-4 h-4 flex-shrink-0" />
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@organization.org"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              icon={<Icons.Users className="w-4 h-4" />}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              icon={<Icons.Shield className="w-4 h-4" />}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <Icons.EyeOff className="w-4 h-4" /> : <Icons.Eye className="w-4 h-4" />}
                </button>
              }
              required
            />

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 font-medium select-none">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>Keep me signed in</span>
              </label>
              <button
                type="button"
                onClick={() => success('Password reset link sent to registered email in demo')}
                className="font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <div className="pt-2">
              <Button type="submit" className="w-full" size="lg" loading={loading}>
                Sign In as {formData.role.toUpperCase()} →
              </Button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-500">
            New to the network?{' '}
            <Link to="/signup" className="font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
              Create an organization account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
