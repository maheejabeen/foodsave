import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { Icons } from '../components/Icons';

const Confirmation = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center animate-scale-in">
        <div className="w-20 h-20 bg-gradient-to-br from-success to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-large">
          <Icons.Check />
          <span className="text-white text-3xl">✓</span>
        </div>
        
        <h1 className="text-3xl font-bold text-text-primary mb-3">
          Success!
        </h1>
        
        <p className="text-lg text-text-secondary mb-8">
          Your submission has been received successfully. We'll process it shortly and notify you.
        </p>

        <div className="bg-muted rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-text-secondary">Reference ID:</span>
            <span className="font-mono font-semibold text-text-primary">#FS-2024-0123</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Status:</span>
            <span className="inline-flex items-center gap-1 text-success font-medium">
              <span className="w-2 h-2 bg-success rounded-full"></span>
              Processing
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <Link to="/donor" className="block">
            <Button className="w-full" size="lg">
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/" className="block">
            <Button variant="outline" className="w-full" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Confirmation;
