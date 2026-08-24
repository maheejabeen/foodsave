import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import Modal from '../components/shared/Modal';
import { Icons } from '../components/Icons';
import { useToast } from '../context/ToastContext';
import { getDonations, updateDonationStatus } from '../data/mockData';
import { getStatusBadgeVariant } from '../utils/formatters';
import API from '../utils/api';

const categoryEmoji = {
  Vegetables: '🥬',
  Bakery: '🍞',
  Fruits: '🍎',
  Dairy: '🥛',
  'Prepared Meals': '🍱',
  'Canned Goods': '🥫',
};

const DonorDashboard = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();
  const { success } = useToast();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFood, setSelectedFood] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const fetchFoods = async () => {
    try {
      const res = await API.get('/food');
      if (Array.isArray(res.data) && res.data.length > 0) {
        setFoods(res.data);
      } else {
        setFoods(getDonations());
      }
    } catch {
      setFoods(getDonations());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFoods(); }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/food/status/${id}/${newStatus}`);
    } catch { /* offline fallback */ }
    const updated = updateDonationStatus(id, newStatus);
    setFoods(updated);
    success(`Donation #${id} updated to ${newStatus}`);
  };

  const deliveredCount = foods.filter((f) => ['DELIVERED', 'COMPLETED'].includes(f.status?.toUpperCase())).length;
  const activeCount = foods.filter((f) => ['AVAILABLE', 'RESERVED', 'PENDING', 'IN_TRANSIT'].includes(f.status?.toUpperCase())).length;
  const totalKg = foods.reduce((acc, curr) => acc + (parseFloat(curr.quantity) || curr.numericQuantity || 10), 0);
  const co2Saved = (totalKg * 2.5).toFixed(1);

  return (
    <>
      <TopNavbar
        title="Donor Control Center"
        subtitle="Manage surplus food listings, monitor courier logistics, and view ESG impact"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            title="Total Food Rescued"
            value={`${totalKg} kg`}
            subtitle="Diverted from landfill"
            icon={<Icons.Gift className="w-5 h-5" />}
            trend="up"
            trendValue="+18% this month"
            color="emerald"
          />
          <StatCard
            title="Active Listings"
            value={activeCount}
            subtitle="Awaiting pickup/claim"
            icon={<Icons.Food className="w-5 h-5" />}
            trend="up"
            trendValue="Live Pipeline"
            color="orange"
          />
          <StatCard
            title="Delivered & Verified"
            value={deliveredCount}
            subtitle="Received by shelters"
            icon={<Icons.CheckCircle className="w-5 h-5" />}
            trend="up"
            trendValue="+6 this week"
            color="blue"
          />
          <StatCard
            title="ESG Impact Score"
            value="98.4%"
            subtitle="Zero contamination verified"
            icon={<Icons.Sparkles className="w-5 h-5" />}
            color="purple"
          />
        </div>

        {/* AI Recommendations Banner */}
        <div className="rounded-2xl p-5 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white shadow-xl border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl border border-emerald-500/30 flex-shrink-0">
              🤖
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                AI Logistics Recommendation
              </p>
              <p className="text-sm text-slate-200 mt-0.5">
                Vegetables & Bakery items have optimal match windows in the next 3 hours. Fast-track pickup recommended.
              </p>
            </div>
          </div>
          <Button
            onClick={() => navigate('/donor/donate')}
            size="sm"
            className="flex-shrink-0"
          >
            + New Donation Listing
          </Button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Active Listings */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Recent Donation Pipeline</h2>
                <p className="text-xs text-slate-500 mt-0.5">Track real-time status transitions and courier dispatches</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/donor/history')}>
                View Full Audit →
              </Button>
            </div>

            <div className="divide-y divide-slate-100">
              {loading ? (
                <div className="p-12 text-center">
                  <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-xs text-slate-400">Loading donations...</p>
                </div>
              ) : foods.length === 0 ? (
                <div className="p-12 text-center text-xs text-slate-500">
                  No active donations. Start by listing surplus food!
                </div>
              ) : (
                foods.slice(0, 5).map((food) => {
                  const statusUpper = (food.status || 'AVAILABLE').toUpperCase();
                  const badgeVariant = getStatusBadgeVariant(statusUpper);
                  return (
                    <div
                      key={food.id}
                      className="p-4 sm:p-5 hover:bg-emerald-50/20 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <div className="w-11 h-11 rounded-2xl bg-emerald-50 flex items-center justify-center text-xl flex-shrink-0 border border-emerald-100">
                          {categoryEmoji[food.category] || '🥫'}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-bold text-slate-900 truncate">{food.foodName}</h3>
                            <Badge variant={badgeVariant} size="xs" dot>{statusUpper}</Badge>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            <span className="font-semibold text-slate-700">{food.quantity}</span> · {food.category}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1 truncate">
                            <Icons.MapPin className="w-3 h-3 flex-shrink-0" />
                            {food.pickupAddress || '123 Green Street, Downtown'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-center">
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => { setSelectedFood(food); setShowDetailModal(true); }}
                        >
                          Details
                        </Button>
                        {statusUpper === 'AVAILABLE' && (
                          <Button size="xs" variant="success" onClick={() => handleStatusChange(food.id, 'IN_TRANSIT')}>
                            Dispatch
                          </Button>
                        )}
                        {statusUpper === 'IN_TRANSIT' && (
                          <Button size="xs" onClick={() => handleStatusChange(food.id, 'DELIVERED')}>
                            Mark Delivered
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-5">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-sm font-bold text-slate-900">Donor Actions</h3>
              </div>
              <div className="p-4 space-y-2">
                {[
                  { label: 'List New Food Surplus', icon: Icons.Gift, path: '/donor/donate', variant: 'primary' },
                  { label: 'View Donation Ledger', icon: Icons.History, path: '/donor/history', variant: 'outline' },
                  { label: 'ESG Impact & Tax Receipts', icon: Icons.Chart, path: '/donor/analytics', variant: 'outline' },
                  { label: 'Pickup Location & Schedule', icon: Icons.Settings, path: '/donor/settings', variant: 'outline' },
                ].map((action) => (
                  <Button
                    key={action.path}
                    onClick={() => navigate(action.path)}
                    className="w-full justify-start gap-3"
                    variant={action.variant}
                    size="md"
                  >
                    <action.icon className="w-4 h-4" />
                    <span>{action.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* ESG Impact Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200/80 p-5 space-y-3">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                <Icons.Leaf className="w-4 h-4 text-emerald-600" />
                <span>Verified ESG Reduction</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {co2Saved} kg <span className="text-xs text-slate-500 font-normal">CO2e Saved</span>
              </p>
              <div className="h-2 bg-emerald-200/60 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full w-3/4 progress-bar-animate" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Equivalent to taking {Math.max(1, Math.round(totalKg / 40))} passenger cars off the road for one week.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedFood && (
        <Modal
          isOpen={showDetailModal}
          onClose={() => setShowDetailModal(false)}
          title={`Donation Record #${selectedFood.id}`}
          subtitle="Detailed manifest & compliance specifications"
          size="md"
          footer={
            <Button size="sm" onClick={() => setShowDetailModal(false)}>Close Manifest</Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-2 gap-4">
              {[
                { label: 'Food Name', value: selectedFood.foodName },
                { label: 'Category', value: selectedFood.category },
                { label: 'Quantity', value: selectedFood.quantity },
                { label: 'Storage', value: selectedFood.storageType || 'Temperature Monitored' },
              ].map((f) => (
                <div key={f.label}>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">{f.label}</span>
                  <span className="font-bold text-sm text-slate-900">{f.value}</span>
                </div>
              ))}
            </div>
            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">Pickup Address</span>
              <p className="text-slate-800 font-medium">{selectedFood.pickupAddress || '123 Green Street, Downtown'}</p>
            </div>
            {selectedFood.notes && (
              <div>
                <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">Donor Notes</span>
                <p className="text-slate-700 bg-emerald-50/60 p-3 rounded-lg border border-emerald-200/60 leading-relaxed">
                  {selectedFood.notes}
                </p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </>
  );
};

export default DonorDashboard;
