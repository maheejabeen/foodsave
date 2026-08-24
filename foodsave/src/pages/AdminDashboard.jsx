import React from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';
import { getUsers, getDonations, getActivityLogs } from '../data/mockData';
import { formatDateTime } from '../utils/formatters';

const AdminDashboard = () => {
  const { userRole } = useOutletContext();
  const navigate = useNavigate();

  const users = getUsers();
  const donations = getDonations();
  const logs = getActivityLogs().slice(0, 6);

  const activeDonations = donations.filter((d) =>
    ['AVAILABLE', 'IN_TRANSIT', 'RESERVED'].includes(d.status?.toUpperCase())
  );

  const roleColors = {
    donor: 'bg-emerald-100 text-emerald-700',
    recipient: 'bg-blue-100 text-blue-700',
    admin: 'bg-purple-100 text-purple-700',
    analyst: 'bg-amber-100 text-amber-700',
  };

  return (
    <>
      <TopNavbar
        title="Admin Operations Command"
        subtitle="360° platform governance, courier logistics monitoring, user directory, and compliance oversight"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            title="Registered Organizations"
            value={users.length}
            subtitle="Verified food network nodes"
            icon={<Icons.Users className="w-5 h-5" />}
            trend="up"
            trendValue="+14% this month"
            color="purple"
          />
          <StatCard
            title="Active Donations Queue"
            value={activeDonations.length}
            subtitle="Under active routing"
            icon={<Icons.Gift className="w-5 h-5" />}
            trend="up"
            trendValue="Live Pipeline"
            color="emerald"
          />
          <StatCard
            title="Total Food Rescued"
            value="25.4T"
            subtitle="Across municipal network"
            icon={<Icons.CheckCircle className="w-5 h-5" />}
            color="blue"
          />
          <StatCard
            title="Logistics Reliability"
            value="99.4%"
            subtitle="Zero safe-handling incidents"
            icon={<Icons.Shield className="w-5 h-5" />}
            trend="up"
            trendValue="+0.3%"
            color="green"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Audit Trail */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Live System Audit Trail</h2>
                <p className="text-xs text-slate-500 mt-0.5">Real-time events across donors, recipients, and couriers</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/admin/logs')}>
                View Full Logs →
              </Button>
            </div>

            <div className="divide-y divide-slate-100">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs flex-shrink-0 ${roleColors[log.userRole] || 'bg-slate-100 text-slate-600'}`}>
                      {log.userRole?.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-slate-900 text-xs truncate">{log.userName}</p>
                        <Badge variant="primary" size="xs">{log.userRole}</Badge>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {log.action}: <span className="font-mono text-slate-800 text-[11px]">{log.entity}</span>
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{log.details}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400 flex-shrink-0 whitespace-nowrap">
                    {formatDateTime(log.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-5">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-sm font-bold text-slate-900">Admin Console Shortcuts</h3>
              </div>
              <div className="p-4 space-y-2">
                {[
                  { label: 'User & Charity Directory', icon: Icons.Users, path: '/admin/users' },
                  { label: 'Donation Moderation Queue', icon: Icons.Gift, path: '/admin/donations' },
                  { label: 'Automated ESG Reports', icon: Icons.FileText, path: '/admin/reports' },
                  { label: 'Compliance Audit Trail', icon: Icons.Clipboard, path: '/admin/logs' },
                  { label: 'Platform Parameters', icon: Icons.Settings, path: '/admin/settings' },
                ].map((action) => (
                  <Button
                    key={action.path}
                    onClick={() => navigate(action.path)}
                    className="w-full justify-start gap-3"
                    variant="outline"
                    size="md"
                  >
                    <action.icon className="w-4 h-4" />
                    <span>{action.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Network Health */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border border-purple-200/80 p-5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-purple-900 text-xs">
                <Icons.Shield className="w-4 h-4 text-purple-700" />
                <span>Municipal Network Health</span>
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Active Receiving Points', value: '48', color: 'bg-purple-500' },
                  { label: 'Dispatch Latency', value: '4.2 min avg', color: 'bg-indigo-500' },
                  { label: 'Fulfillment Rate', value: '99.4%', color: 'bg-emerald-500' },
                ].map((m) => (
                  <div key={m.label} className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">{m.label}</span>
                    <span className="font-bold text-slate-900">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
