import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import Modal from '../components/shared/Modal';
import { Icons } from '../components/Icons';
import { useToast } from '../context/ToastContext';
import { getDonations, updateDonationStatus, addActivityLog } from '../data/mockData';
import { getStatusBadgeVariant } from '../utils/formatters';
import API from '../utils/api';

const categoryEmoji = {
  Vegetables: '🥬', Bakery: '🍞', Fruits: '🍎',
  Dairy: '🥛', 'Prepared Meals': '🍱', 'Canned Goods': '🥫',
};

const RecipientDashboard = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();
  const { success } = useToast();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFood, setSelectedFood] = useState(null);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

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

  const handleClaimSubmit = async () => {
    if (!selectedFood) return;
    try {
      await API.post(`/food/request/${selectedFood.id}/1`);
    } catch { /* offline fallback */ }

    const updated = updateDonationStatus(selectedFood.id, 'IN_TRANSIT');
    setFoods(updated);
    addActivityLog({
      userRole: 'recipient',
      userName: 'Hope Community Kitchen',
      action: 'Food Surplus Claimed',
      entity: `${selectedFood.id} (${selectedFood.foodName})`,
      details: 'Claimed for evening distribution. Courier dispatch initiated.',
    });
    setClaimModalOpen(false);
    success(`Claim confirmed for ${selectedFood.foodName}! Courier dispatched.`);
  };

  const filteredFoods = foods.filter((f) => {
    const matchesSearch =
      f.foodName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.donorName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'ALL' || f.category?.toUpperCase() === categoryFilter.toUpperCase();
    return matchesSearch && matchesCat;
  });

  const categories = ['ALL', 'Vegetables', 'Bakery', 'Prepared Meals', 'Fruits', 'Dairy', 'Canned Goods'];

  return (
    <>
      <TopNavbar
        title="Surplus Food Marketplace"
        subtitle="Claim fresh food donations for your non-profit organization in real time"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            title="Available Surpluses"
            value={foods.filter((f) => ['AVAILABLE', 'PENDING'].includes(f.status?.toUpperCase())).length}
            subtitle="Ready for immediate claim"
            icon={<Icons.Food className="w-5 h-5" />}
            color="emerald"
          />
          <StatCard
            title="Active Deliveries"
            value={foods.filter((f) => f.status?.toUpperCase() === 'IN_TRANSIT').length}
            subtitle="Couriers en route"
            icon={<Icons.Truck className="w-5 h-5" />}
            color="blue"
          />
          <StatCard
            title="Total Meals Received"
            value="1,250"
            subtitle="Nourished 450 families"
            icon={<Icons.CheckCircle className="w-5 h-5" />}
            color="purple"
          />
          <StatCard
            title="Cost Savings"
            value="$7,250"
            subtitle="Grocery budget saved"
            icon={<Icons.Sparkles className="w-5 h-5" />}
            color="orange"
          />
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    categoryFilter === cat
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'ALL' ? 'All Categories' : cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-56">
                <input
                  type="text"
                  placeholder="Search food, donor, dietary…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus-ring"
                />
                <Icons.Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2 pointer-events-none" />
              </div>
              <Button size="sm" onClick={() => navigate('/recipient/requests')} className="whitespace-nowrap">
                + Broadcast Urgent Need
              </Button>
            </div>
          </div>
        </div>

        {/* Marketplace Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-slate-900">
              Surplus Food Listings ({filteredFoods.length})
            </h2>
            <span className="text-xs text-slate-500 font-semibold">Live within 15 km radius</span>
          </div>

          {loading ? (
            <div className="p-16 text-center">
              <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs text-slate-400">Loading marketplace...</p>
            </div>
          ) : filteredFoods.length === 0 ? (
            <Card className="p-12 text-center space-y-3">
              <span className="text-4xl">📭</span>
              <p className="text-sm font-bold text-slate-800">No surplus food listings match your filter.</p>
              <Button size="sm" variant="outline" onClick={() => { setCategoryFilter('ALL'); setSearchQuery(''); }}>
                Clear Filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFoods.map((item) => {
                const statusUpper = (item.status || 'AVAILABLE').toUpperCase();
                const isClaimable = ['AVAILABLE', 'PENDING'].includes(statusUpper);

                return (
                  <Card key={item.id} hover className="flex flex-col justify-between p-5 space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{categoryEmoji[item.category] || '🥫'}</span>
                          <Badge variant="primary" size="xs">{item.category}</Badge>
                        </div>
                        <Badge variant={getStatusBadgeVariant(statusUpper)} size="xs" dot>
                          {statusUpper}
                        </Badge>
                      </div>

                      <h3 className="font-extrabold text-base text-slate-900 mb-1 leading-snug">{item.foodName}</h3>
                      <p className="text-xs font-bold text-emerald-700 mb-3 flex items-center gap-1">
                        <span>🏢</span>
                        <span>{item.donorName || 'Green Valley Farms'}</span>
                      </p>

                      <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-100">
                        {[
                          { label: 'Available', value: item.quantity },
                          { label: 'Storage', value: item.storageType || 'Ambient / Dry' },
                          { label: 'Best Before', value: item.expiryDate || 'N/A', highlight: true },
                        ].map((row) => (
                          <div key={row.label} className="flex justify-between">
                            <span className="text-slate-500">{row.label}:</span>
                            <span className={`font-bold ${row.highlight ? 'text-rose-600' : 'text-slate-900'}`}>
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-slate-400 mt-3 flex items-center gap-1 truncate">
                        <Icons.MapPin className="w-3 h-3 flex-shrink-0" />
                        {item.pickupAddress || '123 Green Street, Downtown'}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-700">
                        Est. {item.peopleFed || 30} meals
                      </span>
                      {isClaimable ? (
                        <Button
                          size="sm"
                          onClick={() => { setSelectedFood(item); setClaimModalOpen(true); }}
                        >
                          Claim Food →
                        </Button>
                      ) : (
                        <Button size="sm" variant="subtle" disabled>Claimed ✓</Button>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Claim Modal */}
      {selectedFood && (
        <Modal
          isOpen={claimModalOpen}
          onClose={() => setClaimModalOpen(false)}
          title={`Claim: ${selectedFood.foodName}`}
          subtitle="Confirm logistics and delivery address for immediate courier dispatch"
          size="md"
          footer={
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => setClaimModalOpen(false)}>Cancel</Button>
              <Button size="sm" onClick={handleClaimSubmit}>
                Confirm Claim & Dispatch Courier →
              </Button>
            </div>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1.5">
              <div className="flex justify-between font-bold text-sm text-emerald-950">
                <span>{selectedFood.foodName}</span>
                <span>{selectedFood.quantity}</span>
              </div>
              <p className="text-xs text-emerald-800">
                Donor: {selectedFood.donorName || 'Green Valley Farms'} · Expiry: {selectedFood.expiryDate}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Delivery Destination Center
              </label>
              <input
                type="text"
                defaultValue="456 Hope Avenue, Hope Community Kitchen, Eastside"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Recipient Contact on Arrival
              </label>
              <input
                type="text"
                defaultValue="Sarah Johnson · +1 (555) 123-4567"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus-ring"
              />
            </div>

            <p className="text-[11px] text-slate-500 italic">
              By confirming, our routing engine reserves this batch and schedules a temperature-controlled courier for immediate delivery.
            </p>
          </div>
        </Modal>
      )}
    </>
  );
};

export default RecipientDashboard;
