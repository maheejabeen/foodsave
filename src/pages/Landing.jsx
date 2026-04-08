import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Card from '../components/Card';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🎁',
      title: 'Donate Food',
      description: 'Share surplus food with those in need and reduce waste',
      path: '/features/donate',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: '🍽️',
      title: 'Request Food',
      description: 'Access nutritious meals when you need them most',
      path: '/features/request',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: '📊',
      title: 'Track Impact',
      description: 'Monitor your contributions and environmental impact',
      path: '/features/impact',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: '🌍',
      title: 'Save Planet',
      description: 'Join the movement to reduce food waste globally',
      path: '/features/planet',
      color: 'from-orange-500 to-red-600'
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '50K+', label: 'Meals Saved' },
    { value: '25T', label: 'Food Rescued' },
    { value: '95%', label: 'Success Rate' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary-50/30 to-white">
      <Navbar />
      
      <section className="pt-20 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-primary-600 rounded-full animate-pulse-soft"></span>
            Join 10,000+ users fighting food waste
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 animate-fade-in">
            Reduce Food Waste,
            <span className="text-primary-600 block mt-2">Feed the Needy</span>
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary mb-10 max-w-2xl mx-auto animate-fade-in">
            AI-powered food waste management connecting donors with recipients for a sustainable future
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free →
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">{stat.value}</p>
                <p className="text-sm text-text-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Explore Features
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Click any card to learn more about our platform features
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                hover 
                className="text-center group cursor-pointer"
                onClick={() => navigate(feature.path)}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-soft`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary mb-4">{feature.description}</p>
                <span className="text-primary-600 text-sm font-medium group-hover:underline">
                  Learn More →
                </span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 bg-gradient-to-br from-primary-600 to-primary-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of users fighting food waste together
          </p>
          <Link to="/signup">
            <Button variant="secondary" size="lg" className="shadow-large">
              Start Your Journey Today
            </Button>
          </Link>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border bg-white">
        <div className="max-w-6xl mx-auto text-center text-text-secondary text-sm">
          <p>© 2024 FoodSaver. All rights reserved. Built with ❤️ for a sustainable future.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
