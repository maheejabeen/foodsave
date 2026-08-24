import React from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';

const DonorAnalytics = () => {
  const { userRole } = useOutletContext();
  const { success } = useToast();

  const monthlyTrend = [
    { month: 'Jan', weightKg: 140, meals: 280, pct: 56 },
    { month: 'Feb', weightKg: 185, meals: 370, pct: 74 },
    { month: 'Mar', weightKg: 220, meals: 440, pct: 88 },
    { month: 'Apr', weightKg: 195, meals: 390, pct: 78 },
    { month: 'May', weightKg: 250, meals: 500, pct: 100 },
  ];

  const categoryBreakdown = [
    { category: 'Vegetables & Greens', count: 32, percentage: 38, color: 'bg-emerald-500', icon: '🥬' },
    { category: 'Bakery & Grains', count: 24, percentage: 28, color: 'bg-amber-500', icon: '🍞' },
    { category: 'Prepared Meals', count: 15, percentage: 18, color: 'bg-teal-500', icon: '🍱' },
    { category: 'Dairy & Eggs', count: 10, percentage: 11, color: 'bg-blue-500', icon: '🥛' },
    { category: 'Fresh Fruits', count: 5, percentage: 5, color: 'bg-rose-500', icon: '🍎' },
  ];

  const exportReport = (format) => {
    success(`Exported complete ESG Impact Certificate (${format}) for fiscal cycle.`);
  };

  return (
    <>
      <TopNavbar
        title="Donor Impact & ESG Intelligence"
        subtitle="Verifiable carbon accounting, landfill diversion analytics, and social nutrition metrics"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard
            title="Total Food Rescued"
            value="990 kg"
            subtitle="1,980 wholesome meals"
            icon={<Icons.Gift className="w-6 h-6" />}
            trend="up"
            trendValue="+24% YoY"
            color="emerald"
          />
          <StatCard
            title="CO2 Emissions Averted"
            value="2,475 kg"
            subtitle="Methane landfill reduction"
            icon={<Icons.Leaf className="w-6 h-6" />}
            trend="up"
            trendValue="Verified EPA Formula"
            color="green"
          />
          <StatCard
            title="Beneficiaries Nourished"
            value="640"
            subtitle="Across 4 charity kitchens"
            icon={<Icons.Users className="w-6 h-6" />}
            trend="up"
            trendValue="+15% this quarter"
            color="blue"
          />
          <StatCard
            title="Tax-Deductible Value"
            value="$5,742"
            subtitle="Estimated fair market value"
            icon={<Icons.FileText className="w-6 h-6" />}
            color="purple"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Monthly Bar Chart */}
          <Card className="lg:col-span-7 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Monthly Surplus Diversion Volume
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Kilograms diverted per month</p>
              </div>
              <Badge variant="success" size="xs">
                Consistent Growth
              </Badge>
            </div>

            <div className="space-y-4 pt-2">
              {monthlyTrend.map((m) => (
                <div key={m.month} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-700 w-12">{m.month}</span>
                    <span className="text-emerald-700">{m.weightKg} kg ({m.meals} meals)</span>
                  </div>
                  <div className="h-4 bg-slate-100 rounded-full overflow-hidden p-0.5">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-700"
                      style={{ width: `${m.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Category Distribution */}
          <Card className="lg:col-span-5 p-6 space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Surplus by Category
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Product composition analysis</p>
            </div>

            <div className="space-y-3.5">
              {categoryBreakdown.map((c) => (
                <div key={c.category} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <span>{c.icon}</span>
                      <span>{c.category}</span>
                    </span>
                    <span className="font-bold text-slate-900">{c.percentage}% ({c.count})</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* ESG Certificate Banner */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white border-none shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <Badge variant="success" size="sm" className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30">
                Official Compliance Statement
              </Badge>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                Download Verified ESG Sustainability Certificate
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Compliant with Corporate Social Responsibility (CSR) and Greenhouse Gas Protocol (GHGP) Scope 3 waste reduction reporting standards.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button size="sm" onClick={() => exportReport('PDF')} className="bg-emerald-500 text-white hover:bg-emerald-600">
                <Icons.Download className="w-4 h-4" />
                <span>Export PDF Certificate</span>
              </Button>
              <Button size="sm" variant="outline" onClick={() => exportReport('CSV')} className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                Export Raw Data (CSV)
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default DonorAnalytics;
