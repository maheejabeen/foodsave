import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../components/TopNavbar';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { Icons } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { resetToDefaults } from '../data/mockData';

const Settings = () => {
  const { userRole } = useOutletContext();
  const { user, updateProfile } = useAuth();
  const { success, warning } = useToast();

  const [profileData, setProfileData] = useState({
    name: user?.name || 'Elena Rostova',
    email: user?.email || 'donor@foodsave.org',
    organization: user?.organization || 'Green Valley Organic Farms',
    phone: '+1 (555) 234-8901',
    address: '123 Green Street, Downtown Kitchen #4',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: true,
    dispatchUpdates: true,
    weeklyReports: true,
  });

  const [apiKey] = useState('fs_live_98a7bc89d2e3f1450a8b9c0d1e2f');
  const [copiedKey, setCopiedKey] = useState(false);

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: profileData.name,
      email: profileData.email,
      organization: profileData.organization,
    });
    success('Profile and organization details saved successfully!');
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      warning('New passwords do not match');
      return;
    }
    success('Password updated securely.');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleCopyKey = () => {
    navigator.clipboard?.writeText(apiKey);
    setCopiedKey(true);
    success('API Key copied to clipboard!');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleResetData = () => {
    resetToDefaults();
    success('Reset platform mock data store to factory defaults. Refreshing...');
    setTimeout(() => window.location.reload(), 1000);
  };

  return (
    <>
      <TopNavbar
        title="Settings & System Preferences"
        subtitle="Manage account credentials, automated dispatch alerts, and developer API keys"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 max-w-4xl mx-auto">
        {/* Profile Card */}
        <Card className="p-6 sm:p-8 shadow-soft">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Organization & Profile Information</h3>
              <p className="text-xs text-slate-500 mt-0.5">Primary dispatch contact and verified facility address</p>
            </div>
            <Badge variant="primary" size="xs" className="capitalize">
              {user?.role || userRole} Account
            </Badge>
          </div>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Primary Contact Name"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                required
              />
              <Input
                label="Organization / Company"
                value={profileData.organization}
                onChange={(e) => setProfileData({ ...profileData, organization: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Notification Email"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                required
              />
              <Input
                label="Direct Phone Number"
                type="tel"
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                required
              />
            </div>

            <Input
              label="Primary Facility / Pickup Bay Address"
              value={profileData.address}
              onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
              icon={<Icons.MapPin className="w-4 h-4" />}
              required
            />

            <div className="pt-2 flex justify-end">
              <Button type="submit" size="sm">
                Save Profile Changes
              </Button>
            </div>
          </form>
        </Card>

        {/* Security & Password */}
        <Card className="p-6 sm:p-8 shadow-soft">
          <div className="mb-6 pb-4 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900">Security & Authentication</h3>
            <p className="text-xs text-slate-500 mt-0.5">Update password and session access keys</p>
          </div>

          <form onSubmit={handlePasswordSave} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              placeholder="••••••••"
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="••••••••"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              />
            </div>

            <div className="pt-2 flex justify-end">
              <Button type="submit" variant="outline" size="sm">
                Update Password
              </Button>
            </div>
          </form>
        </Card>

        {/* Notification Preferences */}
        <Card className="p-6 sm:p-8 shadow-soft space-y-5">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900">Automated Dispatch & ESG Notifications</h3>
            <p className="text-xs text-slate-500 mt-0.5">Configure alerting channels for courier pickups and compliance reports</p>
          </div>

          <div className="space-y-3.5 text-xs font-semibold text-slate-800">
            {[
              { key: 'emailAlerts', title: 'Email Dispatch Confirmations', desc: 'Receive instant PDFs for every claimed and completed donation' },
              { key: 'smsAlerts', title: 'SMS Courier Arrival Warnings', desc: 'Real-time text alerts when volunteer driver is 5 minutes away' },
              { key: 'dispatchUpdates', title: 'Real-Time Pipeline Status Changes', desc: 'Push notifications whenever a recipient claims your surplus' },
              { key: 'weeklyReports', title: 'Weekly ESG Digest Statements', desc: 'Weekly rollups of meals served, kg diverted, and CO2 averted' },
            ].map((pref) => (
              <label
                key={pref.key}
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-slate-100/60 cursor-pointer transition-colors"
              >
                <div>
                  <p className="font-bold text-slate-900">{pref.title}</p>
                  <p className="text-[11px] text-slate-500 font-normal mt-0.5">{pref.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[pref.key]}
                  onChange={(e) => setNotifications({ ...notifications, [pref.key]: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
              </label>
            ))}
          </div>
        </Card>

        {/* Developer API & Integrations */}
        <Card className="p-6 sm:p-8 shadow-soft space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900">Developer API & POS Integration</h3>
            <p className="text-xs text-slate-500 mt-0.5">Connect your kitchen POS, inventory ERP, or external reporting tools</p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Production Live Secret Key
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={apiKey}
                className="w-full font-mono text-xs px-4 py-2.5 bg-slate-100 border border-slate-300 rounded-xl text-slate-800 select-all"
              />
              <Button size="sm" variant="outline" onClick={handleCopyKey}>
                {copiedKey ? 'Copied ✓' : 'Copy'}
              </Button>
            </div>
          </div>
        </Card>

        {/* Demo State Reset */}
        <Card className="p-5 border border-red-200 bg-red-50/30 flex items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-bold text-red-900">Reset Demo State Store</h4>
            <p className="text-[11px] text-red-700 mt-0.5">
              Restore initial seed donations, requests, user accounts, and activity logs to factory state.
            </p>
          </div>
          <Button size="xs" variant="danger" onClick={handleResetData}>
            Reset All Mock Data
          </Button>
        </Card>
      </div>
    </>
  );
};

export default Settings;
