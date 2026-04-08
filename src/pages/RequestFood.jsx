import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import TopNavbar from '../components/TopNavbar';

const RequestFood = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();
  const [formData, setFormData] = useState({
    foodType: 'any',
    quantity: '',
    urgency: 'normal',
    deliveryAddress: '',
    contactNumber: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate('/confirmation');
    }, 1000);
  };

  return (
    <>
      <TopNavbar 
        title="Request Food" 
        subtitle="Request food items from available donations"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Food Type <span className="text-error">*</span>
                  </label>
                  <select
                    value={formData.foodType}
                    onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-text-primary focus-ring hover:border-gray-400 transition-all"
                  >
                    <option value="any">Any Available</option>
                    <option value="vegetables">🥬 Vegetables</option>
                    <option value="fruits">🍎 Fruits</option>
                    <option value="grains">🌾 Grains</option>
                    <option value="dairy">🥛 Dairy</option>
                    <option value="bakery">🍞 Bakery</option>
                    <option value="canned">🥫 Canned Goods</option>
                  </select>
                </div>

                <Input
                  label="Quantity Needed"
                  placeholder="e.g., 5 kg or 10 items"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Urgency Level <span className="text-error">*</span>
                  </label>
                  <select
                    value={formData.urgency}
                    onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-text-primary focus-ring hover:border-gray-400 transition-all"
                  >
                    <option value="low">Low - Within a week</option>
                    <option value="normal">Normal - Within 2-3 days</option>
                    <option value="high">High - Within 24 hours</option>
                    <option value="urgent">Urgent - Immediate</option>
                  </select>
                </div>

                <Input
                  label="Contact Number"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  required
                />
              </div>

              <Input
                label="Delivery Address"
                placeholder="Enter your delivery address"
                value={formData.deliveryAddress}
                onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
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
                  placeholder="Any dietary restrictions or special requirements..."
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button type="submit" size="lg" disabled={loading} className="flex-1">
                  {loading ? 'Submitting...' : 'Submit Request'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/recipient')}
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

export default RequestFood;
