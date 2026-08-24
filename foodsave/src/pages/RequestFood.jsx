import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';
import { useToast } from '../context/ToastContext';
import { addRequest } from '../data/mockData';

const FOOD_TYPES = [
  { value: 'Vegetables & Fresh Produce', label: '🥬 Fresh Produce & Vegetables' },
  { value: 'Bakery & Bread', label: '🍞 Bread & Bakery Items' },
  { value: 'High-Protein & Prepared Meals', label: '🍱 Cooked Meals & Proteins' },
  { value: 'Dairy Products', label: '🥛 Milk, Cheese & Dairy' },
  { value: 'Canned Goods & Grains', label: '🥫 Grains, Rice, Canned Goods' },
  { value: 'Baby Food & Infant Nutrition', label: '🍼 Infant Nutrition & Formula' },
];

const URGENCY_LEVELS = [
  { value: 'urgent', label: '🚨 Urgent — Within 2 to 4 Hours', desc: 'Active shortage for evening dinner service' },
  { value: 'high', label: '⚡ High — Today (Within 12 Hours)', desc: 'Immediate distribution tomorrow morning' },
  { value: 'normal', label: '📅 Normal — Within 2 to 3 Days', desc: 'Weekly pantry restocking cycle' },
];

const STORAGE_FACILITIES = ['Walk-in Cold Storage', 'Commercial Freezers', 'Dry Ambient Warehouse', 'Hot Holding Cabinets'];

const RequestFood = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();
  const { success } = useToast();

  const [formData, setFormData] = useState({
    recipientName: 'Hope Community Kitchen',
    foodType: 'Vegetables & Fresh Produce',
    quantityNeeded: '75 kg',
    urgency: 'high',
    beneficiaries: 150,
    contactNumber: '+1 (555) 123-4567',
    deliveryAddress: '456 Hope Avenue, Eastside Community Center',
    storageCapability: 'Walk-in Cold Storage',
    notes: 'Providing hot dinner meals to 150 sheltered families. No pork, Halal preferred.',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      addRequest(formData);
      success('Urgent food requirement broadcasted to all verified regional donors!');
      navigate('/confirmation');
    }, 600);
  };

  return (
    <>
      <TopNavbar
        title="Broadcast Urgent Food Requirement"
        subtitle="Notify regional farms, grocers, and commercial kitchens of your charity's immediate meal needs"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
        <Card className="p-6 sm:p-9 shadow-xl border border-slate-200/90">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Food Category Required <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.foodType}
                onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus-ring"
              >
                {FOOD_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Estimated Quantity Needed"
                placeholder="e.g. 75 kg or 120 meal packs"
                value={formData.quantityNeeded}
                onChange={(e) => setFormData({ ...formData, quantityNeeded: e.target.value })}
                required
              />
              <Input
                label="Number of Beneficiaries / People to Feed"
                type="number"
                placeholder="e.g. 150"
                value={formData.beneficiaries}
                onChange={(e) => setFormData({ ...formData, beneficiaries: Number(e.target.value) })}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Urgency Priority Level <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {URGENCY_LEVELS.map((u) => (
                  <button
                    key={u.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, urgency: u.value })}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      formData.urgency === u.value
                        ? 'border-emerald-500 bg-emerald-50/70 shadow-soft ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-slate-50/40 hover:bg-slate-100/60'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900 leading-tight">{u.label}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{u.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Recipient Facility Address"
                placeholder="456 Hope Avenue, Eastside Center"
                value={formData.deliveryAddress}
                onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                icon={<Icons.MapPin className="w-4 h-4" />}
                required
              />
              <Input
                label="Coordinator Contact Phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                On-Site Storage Capabilities
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {STORAGE_FACILITIES.map((fac) => (
                  <button
                    key={fac}
                    type="button"
                    onClick={() => setFormData({ ...formData, storageCapability: fac })}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                      formData.storageCapability === fac
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {fac}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Dietary Restrictions, Allergies & Timing Details
              </label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus-ring resize-none"
                placeholder="Specify any dietary restrictions (Halal, Vegetarian, Nut-Free) or gate codes…"
              />
            </div>

            <div className="flex justify-between pt-2">
              <Button type="button" variant="outline" onClick={() => navigate('/recipient/dashboard')}>
                Cancel
              </Button>
              <Button type="submit" size="lg" loading={loading}>
                Broadcast Requirement to Local Donors →
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </>
  );
};

export default RequestFood;
