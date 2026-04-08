import { useNavigate, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';
import { useEffect, useState } from "react";
import API from "../utils/api";

const RecipientDashboard = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();

  // ✅ NEW STATE (from backend)
  const [foods, setFoods] = useState([]);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    API.get("/food")
      .then(res => setFoods(res.data))
      .catch(err => console.log(err));
  }, []);

  // ✅ REQUEST FUNCTION
  const handleRequest = (id) => {
    API.post(`/food/request/${id}/3`)
      .then(() => {
        alert("Request Sent ✅");
      })
      .catch(err => console.log(err));
  };

  return (
    <>
      <TopNavbar 
        title="Recipient Dashboard" 
        subtitle="Find and request available food donations"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard
            title="Active Requests"
            value="3"
            icon={<Icons.Clipboard />}
            color="primary"
          />
          <StatCard
            title="Received Items"
            value="18"
            icon={<Icons.Check />}
            trend="up"
            trendValue="+5 this month"
            color="blue"
          />
          <StatCard
            title="Available Nearby"
            value={foods.length} // ✅ dynamic
            icon={<Icons.Food />}
            color="orange"
          />
          <StatCard
            title="Saved Meals"
            value="45"
            icon={<Icons.Gift />}
            color="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding={false} className="lg:col-span-2">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Available Food</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            <div className="p-4 space-y-3">
              {/* ✅ REPLACED availableFood WITH foods */}
              {foods.map((food) => (
                <div
                  key={food.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary-300 hover:bg-primary-50/30 transition-all group"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                      <Icons.Food />
                    </div>

                    <div className="flex-1">
                      {/* ✅ mapped backend fields */}
                      <p className="font-medium text-text-primary">
                        {food.foodName}
                      </p>

                      <p className="text-sm text-text-secondary">
                        {food.quantity} • {food.category}
                      </p>

                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-text-secondary">
                          📍 {food.pickupAddress}
                        </span>

                        <Badge variant="warning" size="sm">
                          {food.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* ✅ BUTTON CONNECTED */}
                  <Button size="sm" onClick={() => handleRequest(food.id)}>
                    Request
                  </Button>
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
                onClick={() => navigate('/request')}
                className="w-full justify-start gap-3"
                variant="outline"
              >
                <Icons.Food />
                <span>Request Food</span>
              </Button>

              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Clipboard />
                <span>My Requests</span>
              </Button>

              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.History />
                <span>History</span>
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

export default RecipientDashboard;