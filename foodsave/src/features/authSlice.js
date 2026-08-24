export const ROLES = { DONOR: 'donor', RECIPIENT: 'recipient', ADMIN: 'admin', ANALYST: 'analyst' };
export const ROLE_ROUTES = { donor: '/donor/dashboard', recipient: '/recipient/dashboard', admin: '/admin/dashboard', analyst: '/analyst/dashboard' };
export const ROLE_COLORS = {
  donor: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  recipient: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  admin: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  analyst: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};
export const getStoredUser = () => { try { const r = localStorage.getItem('foodsave_active_user'); return r ? JSON.parse(r) : null; } catch { return null; } };
