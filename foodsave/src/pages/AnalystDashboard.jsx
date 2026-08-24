import React from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';

const AnalystDashboard = () => {
  const { userRole } = useOutletContext();
  const navigate = useNavigate();

  const monthlyData = [
    { month: 'Jan', value: 65, target: 80 },
    { month: 'Feb', value: 82, target: 85 },
    { month: 'Mar', value: 96, target: 90 },
    { month: 'Apr', value: 78, target: 95 },
    { month: 'May', value: 110, target: 100 },
    { month: 'Jun', value: 125, target: 110 },
  ];
  const maxVal = Math.max(...monthlyData.map((d) => d.value));

  const sectors = [
    { label: 'Fresh Vegetables & Produce', pct: 36, color: 'bg-emerald-500', icon: '🥬' },
    { label: 'Artisan Bakery & Pastries', pct: 26, color: 'bg-amber-500', icon: '🍞' },
    { label: 'Prepared Commercial Meals', pct: 19, color: 'bg-teal-500', icon: '🍱' },
    { label: 'Dairy & Refrigerated', pct: 14, color: 'bg-blue-500', icon: '🥛' },
    { label: 'Canned Goods & Grains', pct: 5, color: 'bg-slate-400', icon: '🥫' },
  ];

  return (
    <>
      <TopNavbar
        title="ESG & Waste Analytics Hub"
        subtitle="Predictive municipal supply forecasting, carbon offset accounting, and distribution efficiency"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            title="Total Food Rescued"
            value="25.4 Tons"
            subtitle="Diverted across 6 sectors"
            icon={<Icons.Gift className="w-5 h-5" />}
            trend="up"
            trendValue="+21.4% YoY"
            color="emerald"
          />
          <StatCard
            title="Net CO2e Offset"
            value="63.5 Tons"
            subtitle="Verified EPA standard"
            icon={<Icons.Leaf className="w-5 h-5" />}
            trend="up"
            trendValue="+14% this quarter"
            color="green"
          />
          <StatCard
            title="Supply-Demand Gap"
            value="4.8%"
            subtitle="Optimal redistribution balance"
            icon={<Icons.Chart className="w-5 h-5" />}
            trend="up"
            trendValue="High Velocity"
            color="purple"
          />
          <StatCard
            title="Charity Satisfaction"
            value="4.9 / 5"
            subtitle="Based on 280+ ratings"
            icon={<Icons.Sparkles className="w-5 h-5" />}
            color="orange"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bar Chart */}
          <Card className="lg:col-span-7 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Municipal Food Rescue Velocity (Tons/Mo)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Actual vs Target Thresholds</p>
              </div>
              <Badge variant="primary" size="xs">Real-Time ML Index</Badge>
            </div>

            <div className="flex items-end gap-2 sm:gap-4 h-52 pt-4 px-2">
              {monthlyData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-xs font-bold text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.value}T
                  </span>
                  <div className="w-full relative flex items-end h-40">
                    {/* Target line indicator */}
                    <div
                      className="absolute w-full border-t-2 border-dashed border-slate-300/60"
                      style={{ bottom: `${(d.target / maxVal) * 100}%` }}
                    />
                    {/* Bar */}
                    <div
                      className="w-full bg-gradient-to-t from-emerald-600 via-teal-500 to-emerald-400 rounded-t-xl transition-all duration-700 group-hover:brightness-110 shadow-soft"
                      style={{ height: `${(d.value / maxVal) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-500">{d.month}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-gradient-to-t from-emerald-600 to-emerald-400" />
                <span>Actual Rescue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 border-t-2 border-dashed border-slate-400" />
                <span>Target Threshold</span>
              </div>
            </div>
          </Card>

          {/* Sector Breakdown */}
          <Card className="lg:col-span-5 p-6 space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Surplus Source Composition</h3>
              <p className="text-xs text-slate-500 mt-0.5">Aggregated municipal intake streams</p>
            </div>

            <div className="space-y-3.5 pt-1">
              {sectors.map((item, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="font-bold text-slate-900">{item.pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-700`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Total Tracked Streams</span>
              <span className="font-extrabold text-slate-900">100%</span>
            </div>
          </Card>
        </div>

        {/* Intelligence Tools */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Analyst Intelligence Suite</h3>
              <p className="text-xs text-slate-500 mt-0.5">Specialized forecasting and custom dataset builder modules</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '📈', label: 'Supply vs Demand Deep Dive', sub: 'Conversion velocity & gap models', path: '/analyst/analytics', bg: 'bg-emerald-50 text-emerald-700' },
              { icon: '📊', label: 'Custom Dataset Exporter', sub: 'Query builder & raw CSV extraction', path: '/analyst/reports', bg: 'bg-blue-50 text-blue-700' },
              { icon: '⚙️', label: 'Model Parameters & API', sub: 'Webhook endpoints & forecasting API', path: '/analyst/settings', bg: 'bg-purple-50 text-purple-700' },
            ].map((tool) => (
              <Button
                key={tool.path}
                variant="outline"
                className="justify-start gap-3.5 h-auto p-4 text-left border-slate-200 hover:border-emerald-500"
                onClick={() => navigate(tool.path)}
              >
                <div className={`w-10 h-10 rounded-xl ${tool.bg} flex items-center justify-center font-bold flex-shrink-0 text-lg`}>
                  {tool.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-tight">{tool.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{tool.sub}</p>
                </div>
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
};

export default AnalystDashboard;
