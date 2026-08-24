import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { useAuth } from '../../context/AuthContext';

const DonateFeature = () => {
  const { switchRole } = useAuth();

  const steps = [
    {
      step: '01',
      title: 'Catalog Surplus Items',
      desc: 'Enter food item name, category, approximate quantity, storage requirements (refrigerated/ambient), and expiry time.',
      icon: '🍱',
    },
    {
      step: '02',
      title: 'AI Smart Matching',
      desc: 'Our real-time routing algorithm instantly notifies nearby verified charities and soup kitchens within your geographic radius.',
      icon: '⚡',
    },
    {
      step: '03',
      title: 'Courier Pickup',
      desc: 'A volunteer courier or NGO representative is dispatched to your pickup address with temperature-monitored containers.',
      icon: '🚚',
    },
    {
      step: '04',
      title: 'Tax Receipt & ESG Impact',
      desc: 'Receive an instant cryptographically verified donation receipt and carbon reduction impact report for your corporate ESG disclosures.',
      icon: '📜',
    },
  ];

  const benefits = [
    { title: 'Zero Landfill Waste', desc: 'Prevent organic matter from decomposing in landfills and emitting potent methane.' },
    { title: 'Tax Deduction Receipts', desc: 'Receive compliant donation statements detailing fair market value.' },
    { title: 'Doorstep Pickup Support', desc: 'Coordinated logistics partners pick up items directly from your kitchen or store.' },
    { title: 'Live ESG Analytics', desc: 'Track tons diverted, meals provided, and carbon offset on your dashboard.' },
    { title: 'Community Goodwill', desc: 'Directly nourish vulnerable families and shelters in your neighborhood.' },
    { title: 'AI Freshness Guard', desc: 'Smart shelf-life advice to ensure safe, high-quality redistribution.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Header */}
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
              <Button size="sm">Get Started Free →</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
        <Badge variant="primary" size="sm" className="mb-4">
          For Commercial Kitchens, Grocers & Farms
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 mb-4">
          Turn Surplus Food Into <span className="gradient-text-emerald">Community Impact</span>
        </h1>
        <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          List your excess fresh produce, bakery surplus, and prepared meals in seconds. We connect you with verified local non-profits with automated pickup logistics.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => switchRole('donor')}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-soft hover:shadow-glow-primary transition-all"
          >
            Launch Donor Dashboard Demo →
          </button>
          <Link to="/signup">
            <Button variant="outline" size="md">
              Register as a Donor
            </Button>
          </Link>
        </div>
      </div>

      {/* 4-Step Process */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-slate-900 tracking-tight mb-12">
          How the Food Donation Pipeline Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <Card key={idx} hover className="relative overflow-hidden">
              <span className="text-3xl font-black text-emerald-100 absolute top-4 right-4">
                {s.step}
              </span>
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
        <Card className="p-8 sm:p-12 border-2 border-emerald-500/20 bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-8 text-center">
            Key Advantages for Food Donors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-3.5 p-4 rounded-xl bg-white/80 border border-slate-200/80 shadow-soft">
                <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                  ✓
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">{b.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/signup">
              <Button size="lg">
                Create Free Donor Account Today →
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DonateFeature;
