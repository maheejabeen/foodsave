import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import API from '../utils/api';

const Login = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '', role: 'donor' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await API.post('/auth/login', {
        email: formData.email,
        password: formData.password
      });
      const data = response.data.data;
      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.id);
      localStorage.setItem('userRole', data.role);
      login(formData.email, formData.password, formData.role);
    } catch (err) {
      setError('Invalid email or password. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'donor', label: 'Food Donor', icon: '🎁', desc: 'Donate surplus food' },
    { value: 'recipient', label: 'Recipient Org', icon: '🍽️', desc: 'Request food' },
    { value: 'admin', label: 'Admin', icon: '👨‍💼', desc: 'Manage platform' },
    { value: 'analyst', label: 'Data Analyst', icon: '📊', desc: 'View analytics' }
  ];

  return (
    <Card className="w-full max-w-md animate-scale-in">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium">
          <span className="text-white font-bold text-2xl">🍃</span>
        </div>
        <h2 className="text-3xl font-bold text-text-primary mb-2">Welcome Back</h2>
        <p className="text-text-secondary">Sign in to your FoodSaver account</p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">Select Your Role</label>
          <div className="grid grid-cols-2 gap-3">
            {roles.map((role) => (
              <button
                key={role.value}
                type="button"
                onClick={() => setFormData({ ...formData, role: role.value })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.role === role.value
                    ? 'border-primary-600 bg-primary-50 shadow-soft'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-2">{role.icon}</div>
                <div className="font-semibold text-sm text-text-primary">{role.label}</div>
                <div className="text-xs text-text-secondary mt-1">{role.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center cursor-pointer group">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
            <span className="ml-2 text-text-secondary group-hover:text-text-primary transition-colors">Remember me</span>
          </label>
          <button type="button" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
            Forgot password?
          </button>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-text-secondary">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
            Sign up
          </Link>
        </p>
      </div>
    </Card>
  );
};

export default Login;