import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { useAuth } from '../context/AuthContext';
import { getDonations } from '../data/mockData';

const Landing = () => {
  const { switchRole } = useAuth();
  const [simulatorKgs, setSimulatorKgs] = useState(150);
  const [activeRoleTab, setActiveRoleTab] = useState('donor');
  const [openFaq, setOpenFaq] = useState(null);

  const liveDonations = getDonations().slice(0, 3);

  const mealsProvided = Math.round(simulatorKgs * 2);
  const co2PreventedKg = (simulatorKgs * 2.5).toFixed(1);
  const waterSavedLiters = Math.round(simulatorKgs * 840);
  const economicValue = Math.round(simulatorKgs * 5.8);

  const rolePreviews = {
    donor: {
      title: 'Food Donors & Producers',
      desc: 'List surplus perishables in under 60 seconds with AI freshness scanning, automated tax deduction certificates, and instant nearby recipient matching.',
      highlights: ['Automated expiry alerts', 'Tax deduction receipt generator', 'Real-time courier tracking', 'Detailed ESG sustainability dashboard'],
      stats: '72+ tons diverted by active restaurants & supermarkets',
      icon: '🎁',
      color: 'emerald',
      cta: 'Explore Donor Hub',
      role: 'donor',
    },
    recipient: {
      title: 'Non-Profits & Community Kitchens',
      desc: 'Browse live surplus food marketplace, claim high-protein items with zero friction, and receive doorstep deliveries powered by our routing engine.',
      highlights: ['Instant claim marketplace', 'Urgent dietary request broadcaster', 'Delivery status notifications', 'Beneficiary nutrition tracking'],
      stats: '12,500+ vulnerable individuals nourished every week',
      icon: '🍽️',
      color: 'blue',
      cta: 'Explore Recipient Hub',
      role: 'recipient',
    },
    admin: {
      title: 'Logistics & Operations Admins',
      desc: 'Complete 360° platform governance, volunteer dispatch, verified non-profit onboarding, dispute resolution, and compliance audit logs.',
      highlights: ['Real-time logistics dispatch', 'Verification badge moderation', 'Automated municipal reports', 'Complete audit activity logs'],
      stats: '99.4% safe delivery fulfillment reliability rate',
      icon: '🛡️',
      color: 'purple',
      cta: 'Explore Admin Console',
      role: 'admin',
    },
    analyst: {
      title: 'ESG & Data Analysts',
      desc: 'Predictive machine learning models forecasting surplus spikes, neighborhood waste heatmaps, and carbon offset accounting for climate disclosures.',
      highlights: ['Predictive waste heatmaps', 'Supply vs demand gap analysis', 'Automated PDF/CSV exports', 'Carbon offset emission modeling'],
      stats: '145+ metric tons CO2 emission reduction verified',
      icon: '📊',
      color: 'amber',
      cta: 'Explore Analytics Engine',
      role: 'analyst',
    },
  };

  const currentRole = rolePreviews[activeRoleTab];

  const faqs = [
    {
      q: 'How does FoodSaver ensure food safety and quality?',
      a: 'FoodSaver requires all commercial food donors to follow strict cold-chain protocols and expiry thresholds. Our automated guidelines categorize perishability, storage prerequisites, and dietary tags before pickup.',
    },
    {
      q: 'Is FoodSaver free for non-profits and shelters?',
      a: 'Yes! Certified charities, community kitchens, and verified recipient organizations receive 100% free access to claim surplus food donations and schedule deliveries.',
    },
    {
      q: 'Can donors claim tax benefits on donated surplus?',
      a: 'Absolutely. Every completed donation automatically generates a cryptographically verifiable donation receipt and impact certificate detailing estimated fair market value for tax deduction purposes.',
    },
    {
      q: 'How does the platform integrate with restaurant and supermarket ERPs?',
      a: 'FoodSaver provides modern REST APIs and automated batch upload formats so enterprise culinary operators and supermarket chains can automate daily surplus reporting effortlessly.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial text-slate-900 overflow-x-hidden selection:bg-emerald-500 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-44 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow orbs */}
        <div className="hero-glow w-96 h-96 bg-emerald-400/20 -top-20 -left-20" />
        <div className="hero-glow w-80 h-80 bg-teal-400/15 top-10 right-0" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Floating Pill Tag */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 text-xs font-bold mb-8 shadow-soft animate-bounce-in">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI-Driven Zero Food Waste Network</span>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-700 font-semibold">10,000+ Meals Saved This Month</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-950 tracking-tight leading-[1.08] mb-6 animate-fade-in">
            Rescue Surplus Food.{' '}
            <span className="gradient-text-emerald block sm:inline">
              Feed Communities.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-500 max-w-3xl mx-auto mb-10 leading-relaxed font-normal animate-slide-up">
            An ultra-modern redistribution ecosystem connecting food donors, certified charities, and logistics teams with real-time AI matching and verifiable carbon impact metrics.
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-base shadow-glow-primary">
                Join the Network Free →
              </Button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                Explore Demo Portals
              </Button>
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-large text-left">
            {[
              { value: '50,000+', label: 'Meals Delivered', sub: 'To 48 partner shelters' },
              { value: '25.4 Tons', label: 'Food Rescued', sub: 'Zero landfill diversion' },
              { value: '63.5 Tons', label: 'CO2 Equivalent Saved', sub: 'Verified environmental impact' },
              { value: '< 35 Min', label: 'Average Match Time', sub: 'Fast emergency routing' },
            ].map((m, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">{m.value}</p>
                <p className="text-xs sm:text-sm font-semibold text-emerald-700 mt-1">{m.label}</p>
                <p className="text-[11px] text-slate-400">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Impact Simulator */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 opacity-80" />
        <div className="hero-glow w-96 h-96 bg-emerald-500/10 top-0 right-0" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="success" size="sm" className="mb-3 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              Interactive Calculator
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Simulate Your Organization's Impact
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Slide the quantity of surplus food diverted to see real-time community and environmental metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Slider Control */}
            <div className="lg:col-span-5 bg-slate-800/80 p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl backdrop-blur-xl">
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                Monthly Surplus Food Diverted
              </label>
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {simulatorKgs} <span className="text-2xl text-emerald-400 font-semibold">kg</span>
                </span>
                <span className="text-xs text-slate-400">
                  ≈ {(simulatorKgs / 25).toFixed(0)} crates
                </span>
              </div>

              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={simulatorKgs}
                onChange={(e) => setSimulatorKgs(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500 mb-6"
              />

              <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                <span>Cafe (10kg)</span>
                <span>Supermarket (500kg)</span>
                <span>Distributor (1T)</span>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700/80 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Estimated Value Diverted</p>
                  <p className="text-xl font-bold text-white">${economicValue.toLocaleString()} USD</p>
                </div>
                <Link to="/signup">
                  <Button size="sm">Start Donating →</Button>
                </Link>
              </div>
            </div>

            {/* Metric Displays */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: '🍲', value: mealsProvided.toLocaleString(), label: 'Meals Provided', sub: 'Direct to local families', color: 'emerald' },
                { icon: '🌍', value: `${co2PreventedKg} kg`, label: 'CO2 Prevented', sub: 'Methane averted from landfill', color: 'teal' },
                { icon: '💧', value: `${waterSavedLiters.toLocaleString()} L`, label: 'Water Conserved', sub: 'Agricultural irrigation water', color: 'sky' },
              ].map((m, i) => (
                <div key={i} className={`bg-gradient-to-br from-${m.color}-950/60 to-${m.color}-900/40 p-6 rounded-2xl border border-${m.color}-500/30 text-center`}>
                  <div className="text-3xl mb-2">{m.icon}</div>
                  <p className={`text-3xl sm:text-4xl font-black text-${m.color}-400 mb-1`}>{m.value}</p>
                  <p className="text-xs font-bold text-slate-200">{m.label}</p>
                  <p className={`text-[11px] text-${m.color}-300/70 mt-1`}>{m.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Role Interactive Portal Preview */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="primary" size="sm" className="mb-3">
              Role-Based Architecture
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              Tailored Workflows for Every Stakeholder
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Explore the customized interfaces crafted specifically for Donors, Charities, Operations Admins, and ESG Analysts.
            </p>
          </div>

          {/* Role Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {[
              { key: 'donor', label: 'Food Donors', icon: '🎁' },
              { key: 'recipient', label: 'Recipients & NGOs', icon: '🍽️' },
              { key: 'admin', label: 'Admin Ops', icon: '🛡️' },
              { key: 'analyst', label: 'ESG Analysts', icon: '📊' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveRoleTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-200 ${
                  activeRoleTab === tab.key
                    ? 'bg-slate-900 text-white shadow-medium scale-105'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Active Tab Preview Card */}
          <div className="overflow-hidden rounded-2xl border-2 border-emerald-500/20 shadow-xl bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-2xl flex items-center justify-center border border-emerald-500/20">
                    {currentRole.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                      {currentRole.title}
                    </h3>
                    <span className="text-xs font-bold text-emerald-700">
                      ⚡ {currentRole.stats}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">{currentRole.desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {currentRole.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                        ✓
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => switchRole(currentRole.role)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-soft hover:shadow-glow-primary transition-all"
                  >
                    <span>Launch {currentRole.title} Demo</span>
                    <span>→</span>
                  </button>
                  <Link to="/signup">
                    <Button variant="outline" size="md">Create Account</Button>
                  </Link>
                </div>
              </div>

              {/* Mockup Preview */}
              <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-large space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-[11px] font-bold text-slate-400 ml-2">portal.foodsave.org/{currentRole.role}</span>
                  </div>
                  <Badge variant="success" size="xs">Live</Badge>
                </div>

                <div className="space-y-2.5">
                  <div className="h-10 bg-slate-50 rounded-xl p-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Active Pipeline</span>
                    <span className="text-xs font-extrabold text-emerald-600">98.2% Optimal</span>
                  </div>
                  <div className="h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                      AI
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-800">Automated Dispatch Engine</p>
                      <p className="text-[10px] text-slate-500">Route latency optimized under 250ms</p>
                    </div>
                  </div>
                  <div className="h-10 bg-slate-50 rounded-xl p-2 flex items-center justify-between text-xs text-slate-600">
                    <span>Cryptographic ESG Ledger</span>
                    <span className="font-mono text-[10px] text-emerald-700 font-bold">#VERIFIED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Surplus Showcase */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-100/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <div>
              <Badge variant="success" size="sm" className="mb-2">Live Surplus Marketplace</Badge>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Current Food Rescue Opportunities
              </h2>
            </div>
            <Link to="/recipient/dashboard">
              <Button variant="outline" size="sm">View Full Marketplace →</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {liveDonations.map((item) => (
              <Card key={item.id} hover className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="primary" size="xs">{item.category}</Badge>
                    <Badge variant="warning" size="xs">Exp: {item.expiryDate}</Badge>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1 leading-snug">{item.foodName}</h3>
                  <p className="text-xs font-semibold text-emerald-700 mb-2">🏢 {item.donorName}</p>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed">{item.notes}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Available</span>
                    <span className="text-sm font-extrabold text-slate-900">{item.quantity}</span>
                  </div>
                  <button
                    onClick={() => switchRole('recipient')}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-soft transition-colors"
                  >
                    Claim Food →
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm">
              Everything you need to know about participating in the FoodSaver ecosystem.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-emerald-700 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`text-lg text-emerald-600 font-extrabold transition-transform duration-200 ${openFaq === idx ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 animate-slide-down">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-700 via-teal-800 to-emerald-900 text-white text-center relative overflow-hidden">
        <div className="hero-glow w-96 h-96 bg-emerald-400/20 -top-20 left-1/2 -translate-x-1/2" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <Badge variant="success" size="md" className="bg-white/20 text-white border-white/30">
            Join 10,000+ Active Rescuers
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Ready to Zero Out Food Waste in Your City?
          </h2>
          <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Whether you are a food business looking to cut landfill costs or an NGO looking for high-quality nutritious surplus meals, get started in 60 seconds.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-emerald-800 hover:bg-emerald-50 border-white shadow-xl text-base">
                Create Free Account →
              </Button>
            </Link>
            <button
              onClick={() => switchRole('donor')}
              className="px-6 py-3 rounded-xl bg-emerald-800/80 hover:bg-emerald-900 border border-emerald-400/40 text-white font-bold text-base transition-colors"
            >
              Test Live Demo Mode
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-xl flex items-center justify-center shadow-soft">
              <span className="text-white text-base">🍃</span>
            </div>
            <span className="font-black text-slate-900 text-sm">FoodSave Platform</span>
          </div>
          <p>© 2024 FoodSaver AI Systems. Built for sustainable zero-waste communities.</p>
          <div className="flex items-center gap-4 font-semibold text-slate-600">
            <Link to="/features/donate" className="hover:text-emerald-600 transition-colors">Donate</Link>
            <Link to="/features/request" className="hover:text-emerald-600 transition-colors">Request</Link>
            <Link to="/features/impact" className="hover:text-emerald-600 transition-colors">Impact</Link>
            <Link to="/login" className="hover:text-emerald-600 transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
