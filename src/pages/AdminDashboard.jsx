import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';

const AdminDashboard = () => {
  const { userRole } = useOutletContext();

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Donated 5kg vegetables', time: '2 hours ago', type: 'donation' },
    { id: 2, user: 'Jane Smith', action: 'Requested food items', time: '3 hours ago', type: 'request' },
    { id: 3, user: 'Mike Johnson', action: 'Completed delivery', time: '5 hours ago', type: 'delivery' },
    { id: 4, user: 'Sarah Williams', action: 'Registered as donor', time: '6 hours ago', type: 'registration' },
  ];

  return (
    <>
      <TopNavbar 
        title="Admin Dashboard" 
        subtitle="Manage users, donations, and system settings"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard
            title="Total Users"
            value="1,234"
            icon={<Icons.Users />}
            trend="up"
            trendValue="+15% this month"
            color="primary"
          />
          <StatCard
            title="Active Donations"
            value="89"
            icon={<Icons.Gift />}
            color="blue"
          />
          <StatCard
            title="Pending Requests"
            value="23"
            icon={<Icons.Clipboard />}
            color="orange"
          />
          <StatCard
            title="Success Rate"
            value="94%"
            icon={<Icons.Chart />}
            trend="up"
            trendValue="+2%"
            color="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding={false} className="lg:col-span-2">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="p-4 space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center text-primary-700 font-semibold">
                      {activity.user.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">{activity.user}</p>
                      <p className="text-sm text-text-secondary">{activity.action}</p>
                    </div>
                  </div>
                  <span className="text-sm text-text-secondary">{activity.time}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card padding={false}>
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Quick Actions</h2>
            </div>
            <div className="p-4 space-y-2">
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Users />
                <span>Manage Users</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Gift />
                <span>View Donations</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Clipboard />
                <span>View Requests</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Chart />
                <span>Analytics</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Settings />
                <span>System Settings</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
