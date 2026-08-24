import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { useAuth } from '../../context/AuthContext';

// Shared Feature Nav
const FeatureNav = ({ title }) => (
  <nav className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-xl flex items-center justify-center text-white shadow-soft">
          🍃
        </div>
        <span className="font-extrabold text-lg tracking-tight">FoodSave</span>
      </Link>
      <div className="flex items-center gap-3">
        <Link to="/login">
          <Button variant="ghost" size="sm">Sign In</Button>
        </Link>
        <Link to="/signup">
          <Button size="sm">Get Started →</Button>
        </Link>
      </div>
    </div>
  </nav>
);

export const RequestFeature = () => {
  const { switchRole } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial text-slate-900 selection:bg-emerald-500 selection:text-white">
      <FeatureNav title="Request Food" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
        <Badge variant="info" size="sm" className="mb-4">
          For Charities, Food Banks & Shelters
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 mb-4">
          Access Nutritious Meals with <span className="gradient-text-emerald">Zero Friction</span>
        </h1>
        <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Browse real-time listings of surplus groceries, organic produce, and hot meals or broadcast urgent dietary requests directly to nearby commercial donors.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button
            onClick={() => switchRole('recipient')}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-soft hover:shadow-glow-primary transition-all"
          >
            Launch Recipient Market Demo →
          </button>
          <Link to="/signup">
            <Button variant="outline" size="md">
              Register Organization
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <Card hover className="p-6">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Local Geolocation Matching</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Find fresh surplus within a 10 km radius of your charity distribution center for rapid delivery.
            </p>
          </Card>
          <Card hover className="p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Urgent Request Broadcaster</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Facing a sudden shortage? Broadcast an urgent requirement to all verified food suppliers in seconds.
            </p>
          </Card>
          <Card hover className="p-6">
            <div className="text-4xl mb-3">🚚</div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Coordinated Doorstep Delivery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Volunteer courier units pick up the food in thermal storage boxes and transport it directly to your facility.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const ImpactFeature = () => {
  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial text-slate-900 selection:bg-emerald-500 selection:text-white">
      <FeatureNav title="Track Impact" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
        <Badge variant="success" size="sm" className="mb-4">
          ESG & Sustainability Analytics
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 mb-4">
          Verifiable Climate & <span className="gradient-text-emerald">Humanitarian Metrics</span>
        </h1>
        <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Every kilogram of food rescued translates directly into CO2 emission reductions, agricultural water conserved, and nourishing meals provided.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          <Card className="text-center p-6 bg-gradient-to-br from-emerald-50 to-white">
            <p className="text-4xl font-black text-emerald-600 mb-1">25.4T</p>
            <p className="text-xs font-bold text-slate-900">Food Diverted</p>
            <p className="text-[11px] text-slate-500 mt-1">From city landfills</p>
          </Card>
          <Card className="text-center p-6 bg-gradient-to-br from-teal-50 to-white">
            <p className="text-4xl font-black text-teal-600 mb-1">50K+</p>
            <p className="text-xs font-bold text-slate-900">Meals Served</p>
            <p className="text-[11px] text-slate-500 mt-1">To people in need</p>
          </Card>
          <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-white">
            <p className="text-4xl font-black text-blue-600 mb-1">63.5T</p>
            <p className="text-xs font-bold text-slate-900">CO2e Prevented</p>
            <p className="text-[11px] text-slate-500 mt-1">Methane averted</p>
          </Card>
          <Card className="text-center p-6 bg-gradient-to-br from-purple-50 to-white">
            <p className="text-4xl font-black text-purple-600 mb-1">21M L</p>
            <p className="text-xs font-bold text-slate-900">Water Conserved</p>
            <p className="text-[11px] text-slate-500 mt-1">Virtual farm water</p>
          </Card>
        </div>

        <div className="text-center">
          <Link to="/signup">
            <Button size="lg">Start Measuring Your Impact Today →</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const PlanetFeature = () => {
  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial text-slate-900 selection:bg-emerald-500 selection:text-white">
      <FeatureNav title="Save Our Planet" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
        <Badge variant="purple" size="sm" className="mb-4">
          Global Decarbonization Mission
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 mb-4">
          Fighting Climate Change Through <span className="gradient-text-emerald">Food Rescue</span>
        </h1>
        <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Food waste produces 8-10% of all global greenhouse gas emissions. By bridging surplus to need, we create a resilient circular economy.
        </p>

        <Card className="max-w-3xl mx-auto p-8 sm:p-12 text-left bg-gradient-to-br from-emerald-900 to-slate-900 text-white shadow-2xl border-none">
          <h3 className="text-2xl font-black mb-4">Our 2030 Global Target</h3>
          <p className="text-slate-300 text-sm mb-6 leading-relaxed">
            We aim to divert 1,000,000 metric tons of wholesome surplus food from landfills across 100 metropolitan hubs, saving 2.5 million tons of CO2 equivalent emissions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/signup">
              <Button size="md" className="bg-emerald-500 text-white hover:bg-emerald-600">
                Join the Movement Free
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="md" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                Return to Homepage
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
