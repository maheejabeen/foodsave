import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';

const DonateFeature = () => {
  const steps = [
    { title: 'Register', desc: 'Create your donor account', icon: '📝' },
    { title: 'List Food', desc: 'Add food details and quantity', icon: '🍱' },
    { title: 'Get Matched', desc: 'AI matches with recipients', icon: '🤝' },
    { title: 'Arrange Pickup', desc: 'Schedule convenient pickup', icon: '🚚' }
  ];

  const benefits = [
    'Reduce food waste and help environment',
    'Feed people in need',
    'Track your impact with analytics',
    'Tax deduction eligible',
    'Free pickup service',
    'Real-time notifications'
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary-600">🍃 FoodSaver</Link>
          <Link to="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🎁</div>
          <h1 className="text-4xl font-bold text-text-primary mb-4">Donate Food</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Share your surplus food with those in need. Every donation makes a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {steps.map((step, idx) => (
            <Card key={idx} className="text-center">
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-text-primary mb-2">{step.title}</h3>
              <p className="text-sm text-text-secondary">{step.desc}</p>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <h3 className="text-xl font-semibold text-text-primary mb-4">Benefits</h3>
            <ul className="space-y-3">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-text-secondary">{benefit}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Ready to Start?</h3>
            <p className="text-text-secondary mb-6">
              Join thousands of donors making an impact. Sign up now and make your first donation today!
            </p>
            <Link to="/signup">
              <Button className="w-full">Create Donor Account</Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DonateFeature;
