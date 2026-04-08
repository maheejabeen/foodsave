import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import { Icons } from '../../components/Icons';

const DonorAnalytics = () => {
  const { userRole } = useOutletContext();

  const monthlyData = [
    { month: 'Jan', donations: 12, foodSaved: 150 },
    { month: 'Feb', donations: 15, foodSaved: 180 },
    { month: 'Mar', donations: 18, foodSaved: 220 },
    { month: 'Apr', donations: 14, foodSaved: 170 },
    { month: 'May', donations: 20, foodSaved: 250 }
  ];

  const categoryData = [
    { category: 'Vegetables', count: 25, percentage: 35 },
    { category: 'Fruits', count: 18, percentage: 25 },
    { category: 'Bakery', count: 15, percentage: 21 },
    { category: 'Dairy', count: 10, percentage: 14 },
    { category: 'Canned', count: 4, percentage: 5 }
  ];

  return (
    <>
      <TopNavbar
        title="Analytics Dashboard"
        subtitle="Track your donation impact and trends"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Donations"
            value="72"
            icon={<Icons.Gift />}
            trend="up"
            trendValue="+15% this month"
            color="primary"
          />
          <StatCard
            title="Food Saved"
            value="970 kg"
            icon={<Icons.Check />}
            trend="up"
            trendValue="+22%"
            color="green"
          />
          <StatCard
            title="People Helped"
            value="260"
            icon={<Icons.Users />}
            trend="up"
            trendValue="+18%"
            color="blue"
          />
          <StatCard
            title="Impact Score"
            value="94%"
            icon={<Icons.Chart />}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Monthly Donations</h3>
            <div className="space-y-3">
              {monthlyData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary w-12">{item.month}</span>
                  <div className="flex-1 mx-4">
                    <div className="h-8 bg-muted rounded-lg overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-end pr-2"
                        style={{ width: `${(item.donations / 20) * 100}%` }}
                      >
                        <span className="text-xs text-white font-medium">{item.donations}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-text-primary w-16 text-right">{item.foodSaved}kg</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Donations by Category</h3>
            <div className="space-y-4">
              {categoryData.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text-primary">{item.category}</span>
                    <span className="text-sm text-text-secondary">{item.count} donations ({item.percentage}%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-600 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Impact Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-3xl font-bold text-primary-600 mb-2">970 kg</div>
              <div className="text-sm text-text-secondary">Total Food Saved</div>
              <div className="text-xs text-text-secondary mt-1">Equivalent to 1,940 meals</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">485 kg</div>
              <div className="text-sm text-text-secondary">CO2 Emissions Prevented</div>
              <div className="text-xs text-text-secondary mt-1">Environmental impact</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">260</div>
              <div className="text-sm text-text-secondary">People Helped</div>
              <div className="text-xs text-text-secondary mt-1">Across 4 organizations</div>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default DonorAnalytics;
