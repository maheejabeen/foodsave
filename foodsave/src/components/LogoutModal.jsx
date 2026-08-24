import React from 'react';
import { Icons } from './Icons';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const LogoutModal = ({ isOpen, onClose }) => {
  const { logout } = useAuth();

  if (!isOpen) return null;

  const handleLogout = () => {
    onClose();
    logout();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
          onClick={onClose}
        />
        <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-6 animate-scale-in z-10">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-rose-100 rounded-2xl">
            <Icons.Logout className="w-5 h-5 text-rose-600" />
          </div>
          <h3 className="text-lg font-bold text-center text-slate-900 mb-2">Confirm Sign Out</h3>
          <p className="text-center text-sm text-slate-500 mb-6">
            Are you sure you want to sign out? You'll need to sign in again to access your portal.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button variant="danger" className="flex-1" onClick={handleLogout}>Sign Out</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
