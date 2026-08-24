import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import Input from '../components/Input';
import { Icons } from '../components/Icons';
import { addUser } from '../data/mockData';
import API from '../utils/api';

const Signup = () => {
  const { login } = useAuth();
  const { success } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'donor',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = [
    { value: 'donor', label: 'Food Donor', icon: '🎁', desc: 'Restaurants, Bakeries & Farms', color: 'emerald' },
    { value: 'recipient', label: 'Recipient Charity', icon: '🍽️', desc: 'Shelters & Food Banks', color: 'blue' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await API.post('/auth/register', {
        fullName: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role.toUpperCase(),
        phone: formData.phone || '000-0000',
      });
      const data = response.data?.data || response.data;
      const token = data?.accessToken || data?.token;
      if (token) localStorage.setItem('token', token);
      if (data?.userId) localStorage.setItem('userId', String(data.userId));
    } catch {
      // fallback to mock
    }

    setTimeout(() => {
      addUser({
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        phone: formData.phone,
        role: formData.role,
      });
      login(formData.email, formData.password, formData.role);
      success(`Account created! Welcome to FoodSaver, ${formData.name}.`);
    }, 600);
  };

  return (
    <div className="w-full max-w-lg mx-auto animate-scale-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden">
        {/* Header gradient strip */}
        <div className="h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />

        <div className="p-7 sm:p-9">
          <div className="text-center mb-7">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 rounded-3xl flex items-center justify-center mx-auto mb-3 shadow-glow-primary">
              <span className="text-white text-2xl">🍃</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Create Free Account
            </h2>
            <p className="text-xs text-slate-500 mt-1.5">
              Join 10,000+ organizations eliminating food waste
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold flex items-center gap-2 animate-fade-in">
              <Icons.Alert className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Select Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: r.value })}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      formData.role === r.value
                        ? r.color === 'emerald'
                          ? 'border-emerald-500 bg-emerald-50/70 shadow-soft ring-2 ring-emerald-500/20'
                          : 'border-blue-500 bg-blue-50/70 shadow-soft ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
                    }`}
                  >
                    <span className="text-2xl mb-1 block">{r.icon}</span>
                    <p className="text-xs font-bold text-slate-900">{r.label}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Full Name / Primary Contact"
                placeholder="e.g. Jane Smith"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                icon={<Icons.Users className="w-4 h-4" />}
                required
              />
              <Input
                label="Organization / Company"
                placeholder="e.g. Green Valley Kitchen"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                icon={<Icons.Building className="w-4 h-4" />}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Email Address"
                type="email"
                placeholder="contact@org.org"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
            </div>

            <div className="pt-2">
              <Button type="submit" className="w-full" size="lg" loading={loading}>
                Complete Registration & Enter Portal →
              </Button>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
