import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';

const AnalystDashboard = () => {
  const { userRole } = useOutletContext();

  return (
    <>
      <TopNavbar 
        title="Analyst Dashboard" 
        subtitle="Monitor trends and generate insights"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard
            title="Food Saved"
            value="2.5T"
            icon={<Icons.Gift />}
            trend="up"
            trendValue="+18% this month"
            color="primary"
          />
          <StatCard
            title="CO2 Reduced"
            value="1.2T"
            icon={<Icons.Chart />}
            trend="up"
            trendValue="+12%"
            color="blue"
          />
          <StatCard
            title="Avg Response Time"
            value="2.4h"
            icon={<Icons.History />}
            color="orange"
          />
          <StatCard
            title="Satisfaction"
            value="4.8/5"
            icon={<Icons.Check />}
            color="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-lg font-semibold text-text-primary mb-4">Donation Trends</h2>
            <div className="h-64 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl flex items-center justify-center border border-primary-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icons.Chart />
                </div>
                <p className="text-text-secondary font-medium">Chart visualization area</p>
                <p className="text-sm text-text-secondary mt-1">Connect your analytics service</p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-text-primary mb-4">Impact Analysis</h2>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center border border-blue-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icons.Chart />
                </div>
                <p className="text-text-secondary font-medium">Chart visualization area</p>
                <p className="text-sm text-text-secondary mt-1">Connect your analytics service</p>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-text-primary">Generate Reports</h2>
            <Button variant="ghost" size="sm">Schedule Reports</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start gap-3 h-auto py-4">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <Icons.Clipboard />
              </div>
              <div className="text-left">
                <p className="font-medium">Monthly Report</p>
                <p className="text-xs text-text-secondary">Last generated 2 days ago</p>
              </div>
            </Button>
            <Button variant="outline" className="justify-start gap-3 h-auto py-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Icons.Chart />
              </div>
              <div className="text-left">
                <p className="font-medium">Analytics Report</p>
                <p className="text-xs text-text-secondary">Last generated 5 days ago</p>
              </div>
            </Button>
            <Button variant="outline" className="justify-start gap-3 h-auto py-4">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <Icons.Check />
              </div>
              <div className="text-left">
                <p className="font-medium">Impact Report</p>
                <p className="text-xs text-text-secondary">Last generated 1 week ago</p>
              </div>
            </Button>
          </div>
        </Card>
      </div>
    </>
  );
};

export default AnalystDashboard;
