import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const NotFound = ({ message }) => {
  return (
    <div className="min-h-screen bg-slate-50 bg-mesh-radial flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center p-8 sm:p-10 shadow-2xl border border-slate-200/90 bg-white/95 backdrop-blur-xl animate-fade-in">
        <div className="text-6xl mb-4 animate-float">🍃</div>
        <h1 className="text-7xl font-black text-slate-950 tracking-tight mb-2">
          {message ? '403' : '404'}
        </h1>
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          {message ? 'Access Permission Restricted' : 'Page Not Found'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-8 leading-relaxed">
          {message ||
            'The requested portal destination does not exist or has been relocated in the food rescue network.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="flex-1">
            <Button className="w-full" size="md">
              Return Home
            </Button>
          </Link>
          <Link to="/login" className="flex-1">
            <Button variant="outline" className="w-full" size="md">
              Switch Account
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;
