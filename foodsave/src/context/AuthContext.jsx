import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../data/mockData';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('foodsave_active_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('foodsave_active_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password, role = 'donor') => {
    const defaultNames = {
      donor: 'Elena Rostova',
      recipient: 'Sarah Johnson',
      admin: 'Marcus Sterling',
      analyst: 'Dr. Clara Vance',
    };

    const defaultOrgs = {
      donor: 'Green Valley Organic Farms',
      recipient: 'Hope Community Kitchen',
      admin: 'FoodSaver Central Ops',
      analyst: 'Global Sustainable Food Initiative',
    };

    // Check if user exists in mock store or generate structured object
    const users = getUsers();
    const existing = users.find((u) => u.email?.toLowerCase() === email?.toLowerCase());

    const userData = {
      id: existing?.id || `USR-${Math.floor(100 + Math.random() * 900)}`,
      email,
      role: role.toLowerCase(),
      name: existing?.name || defaultNames[role.toLowerCase()] || email.split('@')[0],
      organization: existing?.organization || defaultOrgs[role.toLowerCase()] || 'FoodSaver Network',
      avatar: (existing?.name || defaultNames[role.toLowerCase()] || email).charAt(0).toUpperCase(),
    };

    setUser(userData);
    localStorage.setItem('foodsave_active_user', JSON.stringify(userData));

    const routes = {
      donor: '/donor/dashboard',
      recipient: '/recipient/dashboard',
      admin: '/admin/dashboard',
      analyst: '/analyst/dashboard',
    };

    navigate(routes[role.toLowerCase()] || '/');
  };

  const switchRole = (newRole) => {
    login(`${newRole}@foodsave.org`, 'password123', newRole);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('foodsave_active_user');
    localStorage.removeItem('token');
    sessionStorage.clear();
    navigate('/login');
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => {
      const next = { ...prev, ...updatedFields };
      localStorage.setItem('foodsave_active_user', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole, updateProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
