import React from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';

const AnalystAnalytics = () => {
  const { userRole } = useOutletContext();
  const { success } = useToast();

  const neighborhoodZones = [
    { zone: 'Downtown Metro', rescuedKg: 850, needMet: '98%', status: 'Balanced', color: 'text-emerald-700' },
    { zone: 'Eastside District', rescuedKg: 620, needMet: '92%', status: 'Slight Deficit', color: 'text-amber-700' },
    { zone: 'Westside Corridor', rescuedKg: 540, needMet: '96%', status: 'Balanced', color: 'text-emerald-700' },
    { zone: 'Northside Suburbs', rescuedKg: 390, needMet: '89%', status: 'Surplus Inflow Needed', color: 'text-rose-700' },
  ];

  return (
    <>
      <TopNavbar
        title="Supply vs Demand Intelligence"
        subtitle="Geographic distribution balance, velocity metrics, and regional food loss gap analysis"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard
            title="Redistribution Velocity"
            value="34.2 Min"
            subtitle="Listing to courier dispatch"
            icon={<Icons.Clock className="w-6 h-6" />}
            trend="up"
            trendValue="18% Faster"
            color="emerald"
          />
          <StatCard
            title="Supply Match Efficiency"
            value="97.2%"
            subtitle="Zero expired listings"
            icon={<Icons.CheckCircle className="w-6 h-6" />}
            color="blue"
          />
          <StatCard
            title="Carbon Offset Density"
            value="2.5 kg/kg"
            subtitle="CO2e prevented per kg food"
            icon={<Icons.Leaf className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Municipal Coverage"
            value="100%"
            subtitle="4 of 4 metropolitan zones"
            icon={<Icons.Globe className="w-6 h-6" />}
            color="purple"
          />
        </div>

        {/* Geographic Zone Heatmap Table */}
        <Card className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Regional Redistribution Zones Heatmap
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Supply generation vs recipient intake equilibrium by metropolitan sector
              </p>
            </div>
            <Button size="xs" variant="outline" onClick={() => success('Exported Zone Equilibrium Matrix (CSV)')}>
              Export Zone Data
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {neighborhoodZones.map((z) => (
              <div
                key={z.zone}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3 hover:bg-white hover:shadow-soft transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">{z.zone}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border ${z.color}`}>
                    {z.status}
                  </span>
                </div>

                <div>
                  <span className="text-2xl font-black text-slate-900">{z.rescuedKg} kg</span>
                  <span className="text-xs text-slate-400 block mt-0.5">Monthly Diverted Volume</span>
                </div>

                <div className="pt-2 border-t border-slate-200/70 flex justify-between text-xs font-semibold">
                  <span className="text-slate-500">Charity Need Met:</span>
                  <span className="text-emerald-700 font-bold">{z.needMet}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Predictive Surplus Spike Forecast */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-slate-900 to-emerald-950 text-white space-y-4">
          <Badge variant="success" size="sm" className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30">
            Machine Learning Predictive Model
          </Badge>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Upcoming Surplus Volume Surge Forecast (Weekend Model)
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
            Based on historical catering schedules and weekend retail inventory cycles, an estimated <span className="text-emerald-400 font-bold">+35% surplus spike</span> is projected for Bakery and Prepared Meals this Friday evening. Automated courier pre-allocation has been provisioned.
          </p>
        </Card>
      </div>
    </>
  );
};

export default AnalystAnalytics;
