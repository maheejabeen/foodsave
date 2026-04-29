import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import TopNavbar from '../components/TopNavbar';
import API from '../utils/api';

const DonateFood = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();
  const [formData, setFormData] = useState({
    foodItem: '',
    quantity: '',
    category: 'vegetables',
    expiryDate: '',
    pickupAddress: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userId = localStorage.getItem('userId') || 2;
      await API.post(`/food?donorId=${userId}`, {
        foodName: formData.foodItem,
        quantity: formData.quantity,
        category: formData.category,
        expiryDate: formData.expiryDate,
        pickupAddress: formData.pickupAddress,
        description: formData.notes,
        unit: 'kg'
      });
      navigate('/confirmation');
    } catch (err) {
      setError('Failed to submit donation. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TopNavbar 
        title="Donate Food" 
        subtitle="Share your surplus food with those in need"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Food Item"
                  placeholder="e.g., Fresh Vegetables"
                  value={formData.foodItem}
                  onChange={(e) => setFormData({ ...formData, foodItem: e.target.value })}
                  required
                />
                <Input
                  label="Quantity"
                  placeholder="e.g., 5"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Category <span className="text-error">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-text-primary focus-ring hover:border-gray-400 transition-all"
                  >
                    <option value="vegetables">🥬 Vegetables</option>
                    <option value="fruits">🍎 Fruits</option>
                    <option value="grains">🌾 Grains</option>
                    <option value="dairy">🥛 Dairy</option>
                    <option value="bakery">🍞 Bakery</option>
                    <option value="canned">🥫 Canned Goods</option>
                  </select>
                </div>

                <Input
                  label="Expiry Date"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  required
                />
              </div>

              <Input
                label="Pickup Address"
                placeholder="Enter your address"
                value={formData.pickupAddress}
                onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                required
              />

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Additional Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows="4"
                  className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-text-primary placeholder-gray-400 focus-ring hover:border-gray-400 transition-all resize-none"
                  placeholder="Any special instructions or details..."
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button type="submit" size="lg" disabled={loading} className="flex-1">
                  {loading ? 'Submitting...' : 'Submit Donation'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/donor')}
                  className="flex-1 sm:flex-none"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default DonateFood;