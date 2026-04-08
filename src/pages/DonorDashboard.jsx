import { useNavigate, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';
import { useEffect, useState } from "react";
import API from "../utils/api";

const DonorDashboard = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();

  // ✅ BACKEND STATE
  const [foods, setFoods] = useState([]);

  // ✅ FETCH DATA
  const fetchFoods = () => {
    API.get("/food")
      .then(res => setFoods(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  return (
    <>
      <TopNavbar 
        title="Donor Dashboard" 
        subtitle="Track your donations and make an impact"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard
            title="Total Donations"
            value={foods.length} // ✅ dynamic
            icon={<Icons.Gift />}
            trend="up"
            trendValue="+12% this month"
            color="primary"
          />
          <StatCard
            title="Pending Requests"
            value={foods.filter(f => f.status === "RESERVED").length} // ✅ dynamic
            icon={<Icons.Alert />}
            color="orange"
          />
          <StatCard
            title="People Helped"
            value="48"
            icon={<Icons.Users />}
            trend="up"
            trendValue="+8 this week"
            color="blue"
          />
          <StatCard
            title="Impact Score"
            value="92%"
            icon={<Icons.Check />}
            color="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding={false} className="lg:col-span-2">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Recent Donations</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            <div className="p-4 space-y-3">
              {/* ✅ REPLACED STATIC WITH BACKEND */}
              {foods.map((food) => (
                <div
                  key={food.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary-300 hover:bg-primary-50/30 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                      <Icons.Gift />
                    </div>

                    <div>
                      <p className="font-medium text-text-primary">
                        {food.foodName}
                      </p>

                      <p className="text-sm text-text-secondary">
                        {food.quantity} • {food.category}
                      </p>

                      <p className="text-xs text-text-secondary mt-0.5">
                        📍 {food.pickupAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="warning">
                      {food.status}
                    </Badge>

                    {/* ✅ ACCEPT / REJECT ONLY WHEN RESERVED */}
                    {food.status === "RESERVED" && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => {
                            API.put(`/food/status/${food.id}/COMPLETED`)
                              .then(() => {
                                alert("Accepted ✅");
                                fetchFoods();
                              });
                          }}
                        >
                          Accept
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            API.put(`/food/status/${food.id}/EXPIRED`)
                              .then(() => {
                                alert("Rejected ❌");
                                fetchFoods();
                              });
                          }}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padding={false}>
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Quick Actions</h2>
            </div>
            <div className="p-4 space-y-2">
              <Button
                onClick={() => navigate('/donate')}
                className="w-full justify-start gap-3"
                variant="outline"
              >
                <Icons.Gift />
                <span>Donate Food</span>
              </Button>

              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.History />
                <span>View History</span>
              </Button>

              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Chart />
                <span>View Analytics</span>
              </Button>

              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Settings />
                <span>Settings</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default DonorDashboard;