import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';

export const RequestFeature = () => (
  <div className="min-h-screen bg-background">
    <nav className="bg-white border-b border-border p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary-600">🍃 FoodSaver</Link>
        <Link to="/signup"><Button size="sm">Get Started</Button></Link>
      </div>
    </nav>
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🍽️</div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">Request Food</h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Access nutritious meals for your organization or community.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="text-4xl mb-3">📋</div>
          <h3 className="font-semibold mb-2">Submit Request</h3>
          <p className="text-sm text-text-secondary">Specify food type and quantity needed</p>
        </Card>
        <Card className="text-center">
          <div className="text-4xl mb-3">✅</div>
          <h3 className="font-semibold mb-2">Get Approved</h3>
          <p className="text-sm text-text-secondary">Admin reviews and approves requests</p>
        </Card>
        <Card className="text-center">
          <div className="text-4xl mb-3">🚚</div>
          <h3 className="font-semibold mb-2">Receive Food</h3>
          <p className="text-sm text-text-secondary">Food delivered to your location</p>
        </Card>
      </div>
    </div>
  </div>
);

export const ImpactFeature = () => (
  <div className="min-h-screen bg-background">
    <nav className="bg-white border-b border-border p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary-600">🍃 FoodSaver</Link>
        <Link to="/signup"><Button size="sm">Get Started</Button></Link>
      </div>
    </nav>
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">📊</div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">Track Your Impact</h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          See the real-time difference you're making in your community.
        </p>
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Food Saved', value: '2.5T', icon: '🍱' },
          { label: 'People Fed', value: '10K+', icon: '👥' },
          { label: 'CO2 Reduced', value: '1.2T', icon: '🌍' },
          { label: 'Donations', value: '5K+', icon: '🎁' }
        ].map((stat, idx) => (
          <Card key={idx} className="text-center">
            <div className="text-4xl mb-3">{stat.icon}</div>
            <div className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</div>
            <p className="text-sm text-text-secondary">{stat.label}</p>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

export const PlanetFeature = () => (
  <div className="min-h-screen bg-background">
    <nav className="bg-white border-b border-border p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary-600">🍃 FoodSaver</Link>
        <Link to="/signup"><Button size="sm">Get Started</Button></Link>
      </div>
    </nav>
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🌍</div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">Save Our Planet</h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Join the global movement to reduce food waste and fight climate change.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-xl font-semibold mb-4">Environmental Impact</h3>
          <ul className="space-y-3">
            {[
              'Reduce greenhouse gas emissions',
              'Conserve water and energy',
              'Minimize landfill waste',
              'Support sustainable practices'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span className="text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-emerald-100">
          <h3 className="text-xl font-semibold mb-4">Take Action Now</h3>
          <p className="text-text-secondary mb-6">
            Every meal saved prevents 2.5kg of CO2 emissions. Start making a difference today!
          </p>
          <Link to="/signup">
            <Button className="w-full">Join the Movement</Button>
          </Link>
        </Card>
      </div>
    </div>
  </div>
);
