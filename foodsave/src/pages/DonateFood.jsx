import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';
import { useToast } from '../context/ToastContext';
import { addDonation } from '../data/mockData';
import API from '../utils/api';

const CATEGORIES = [
  { value: 'Vegetables', label: 'Vegetables & Greens', icon: '🥬', desc: 'Fresh produce, leafy greens' },
  { value: 'Bakery', label: 'Bakery & Bread', icon: '🍞', desc: 'Sourdough, pastries, baguettes' },
  { value: 'Prepared Meals', label: 'Prepared Meals', icon: '🍱', desc: 'Cooked chef dishes, box meals' },
  { value: 'Fruits', label: 'Fresh Fruits', icon: '🍎', desc: 'Apples, citrus, bananas, berries' },
  { value: 'Dairy', label: 'Dairy & Eggs', icon: '🥛', desc: 'Milk, cheese, yogurt, eggs' },
  { value: 'Canned Goods', label: 'Canned & Grains', icon: '🥫', desc: 'Beans, rice, pasta, shelf stable' },
];

const STORAGE_TYPES = ['Ambient / Dry', 'Refrigerated (2-4°C)', 'Frozen (-18°C)', 'Insulated Thermal Hot'];
const DIETARY_TAGS = ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Nut-Free', 'Organic'];

const DonateFood = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();
  const { success, error: toastError } = useToast();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    foodItem: '',
    category: 'Vegetables',
    quantity: '25',
    unit: 'kg',
    storageType: 'Refrigerated (2-4°C)',
    expiryDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    pickupAddress: '123 Green Street, Downtown Kitchen #4',
    pickupTimeWindow: 'Today between 2:00 PM – 5:00 PM',
    dietary: ['Vegetarian', 'Organic'],
    notes: 'Packed in clean, food-grade containers. Temperature strictly monitored.',
  });
  const [loading, setLoading] = useState(false);

  const toggleDietary = (tag) => {
    setFormData((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(tag)
        ? prev.dietary.filter((t) => t !== tag)
        : [...prev.dietary, tag],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        foodName: formData.foodItem,
        category: formData.category,
        quantity: `${formData.quantity} ${formData.unit}`,
        storageType: formData.storageType,
        expiryDate: formData.expiryDate,
        pickupAddress: formData.pickupAddress,
        notes: `${formData.notes} | Window: ${formData.pickupTimeWindow} | Tags: ${formData.dietary.join(', ')}`,
        donorName: 'Green Valley Organic Farms',
      };

      // Attempt API sync
      try {
        await API.post('/food', payload);
      } catch {
        // Fallback gracefully in demo mode
      }

      // Add to persistent reactive mock store
      addDonation(payload);
      success('Donation record created and dispatched to local charity network!');
      navigate('/confirmation');
    } catch (err) {
      toastError('Failed to publish donation listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TopNavbar
        title="List Surplus Food Donation"
        subtitle="Catalog surplus items for instantaneous AI matching and automated courier pickup"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
        {/* Step Indicator */}
        <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          {[
            { s: 1, label: 'Food Category & Name' },
            { s: 2, label: 'Quantity & Storage' },
            { s: 3, label: 'Pickup & Schedule' },
          ].map((item, idx) => (
            <div key={item.s} className="flex items-center gap-2 sm:gap-3 flex-1 justify-center">
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs transition-colors ${
                  step >= item.s
                    ? 'bg-emerald-600 text-white shadow-soft'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {step > item.s ? '✓' : item.s}
              </div>
              <span
                className={`text-xs font-bold hidden sm:inline ${
                  step >= item.s ? 'text-slate-900' : 'text-slate-400'
                }`}
              >
                {item.label}
              </span>
              {idx < 2 && <div className="hidden md:block h-0.5 flex-1 bg-slate-100 mx-2" />}
            </div>
          ))}
        </div>

        {/* Wizard Form */}
        <Card className="p-6 sm:p-9 shadow-xl border border-slate-200/90">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Category & Name */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Select Food Category <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, category: cat.value })}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          formData.category === cat.value
                            ? 'border-emerald-500 bg-emerald-50/70 shadow-soft ring-2 ring-emerald-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
                        }`}
                      >
                        <span className="text-3xl mb-1.5 block">{cat.icon}</span>
                        <p className="text-xs font-bold text-slate-900">{cat.label}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{cat.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <Input
                  label="Item Description / Title"
                  placeholder="e.g. Organic Hydroponic Butterhead Lettuce & Spinach"
                  value={formData.foodItem}
                  onChange={(e) => setFormData({ ...formData, foodItem: e.target.value })}
                  icon={<Icons.Food className="w-4 h-4" />}
                  required
                />

                <div className="flex justify-end pt-2">
                  <Button
                    type="button"
                    disabled={!formData.foodItem.trim()}
                    onClick={() => setStep(2)}
                  >
                    Next: Quantity & Storage →
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Quantity & Storage */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <Input
                      label="Surplus Quantity"
                      type="number"
                      placeholder="e.g. 25"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Measurement Unit
                    </label>
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus-ring"
                    >
                      <option value="kg">Kilograms (kg)</option>
                      <option value="items">Individual Items / Packs</option>
                      <option value="liters">Liters (L)</option>
                      <option value="crates">Crates / Boxes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Storage & Temperature Requirements
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {STORAGE_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, storageType: type })}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                          formData.storageType === type
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20'
                            : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Dietary & Quality Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DIETARY_TAGS.map((tag) => {
                      const selected = formData.dietary.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleDietary(tag)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                            selected
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {selected ? `✓ ${tag}` : `+ ${tag}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>
                    ← Back
                  </Button>
                  <Button type="button" onClick={() => setStep(3)}>
                    Next: Pickup Schedule →
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Pickup & Schedule */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Safe Consumption Expiry Date"
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    required
                  />
                  <Input
                    label="Preferred Pickup Time Window"
                    placeholder="e.g. Today between 2:00 PM – 5:00 PM"
                    value={formData.pickupTimeWindow}
                    onChange={(e) => setFormData({ ...formData, pickupTimeWindow: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Pickup Address / Kitchen Loading Bay"
                  placeholder="e.g. 123 Green Street, Bay #4, Downtown"
                  value={formData.pickupAddress}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  icon={<Icons.MapPin className="w-4 h-4" />}
                  required
                />

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Handling Instructions & Courier Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus-ring resize-none"
                    placeholder="Provide any gate codes, packaging details, or dietary instructions…"
                  />
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-emerald-950">
                    <span>Listing Summary:</span>
                    <span>{formData.quantity} {formData.unit} of {formData.foodItem || 'Food'}</span>
                  </div>
                  <p className="text-emerald-800">
                    Est. People Fed: <span className="font-bold">{Math.round((parseFloat(formData.quantity) || 10) * 2)} individuals</span> | Est. CO2 Saved: <span className="font-bold">{((parseFloat(formData.quantity) || 10) * 2.5).toFixed(1)} kg</span>
                  </p>
                </div>

                <div className="flex justify-between pt-2">
                  <Button type="button" variant="outline" onClick={() => setStep(2)}>
                    ← Back
                  </Button>
                  <Button type="submit" size="lg" loading={loading}>
                    Publish Donation & Notify Shelters →
                  </Button>
                </div>
              </div>
            )}
          </form>
        </Card>
      </div>
    </>
  );
};

export default DonateFood;
