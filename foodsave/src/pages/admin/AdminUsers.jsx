import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Table from '../../components/shared/Table';
import Modal from '../../components/shared/Modal';
import Input from '../../components/Input';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';
import { getUsers, addUser, toggleUserStatus } from '../../data/mockData';

const AdminUsers = () => {
  const { userRole } = useOutletContext();
  const { success, warning } = useToast();
  const [users, setUsers] = useState(getUsers());
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    organization: '',
    role: 'donor',
    phone: '',
  });

  const handleToggleStatus = (id, name) => {
    const updated = toggleUserStatus(id);
    setUsers(updated);
    warning(`Toggled active status for user ${name}`);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;
    const created = addUser(newUser);
    setUsers(getUsers());
    setShowAddModal(false);
    success(`Registered new organization: ${created.name} (${created.role})`);
    setNewUser({ name: '', email: '', organization: '', role: 'donor', phone: '' });
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.organization?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role?.toLowerCase() === roleFilter.toLowerCase();
    return matchesSearch && matchesRole;
  });

  const columns = [
    {
      header: 'User ID',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-800">
          {row.id}
        </span>
      ),
    },
    {
      header: 'Representative & Contact',
      accessor: 'name',
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900 leading-tight">{row.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">{row.email}</p>
        </div>
      ),
    },
    {
      header: 'Organization',
      accessor: 'organization',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-800">{row.organization || 'Independent'}</p>
          <span className="text-[10px] text-emerald-700 font-bold">✓ Verified Entity</span>
        </div>
      ),
    },
    {
      header: 'Role',
      accessor: 'role',
      render: (row) => {
        const variant =
          row.role === 'admin'
            ? 'purple'
            : row.role === 'donor'
            ? 'primary'
            : row.role === 'recipient'
            ? 'info'
            : 'warning';
        return (
          <Badge variant={variant} size="xs">
            {row.role?.toUpperCase()}
          </Badge>
        );
      },
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Active' ? 'success' : 'error'} size="xs" dot>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleToggleStatus(row.id, row.name)}
            className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-colors ${
              row.status === 'Active'
                ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            {row.status === 'Active' ? 'Suspend' : 'Activate'}
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <TopNavbar
        title="Organization & User Directory"
        subtitle="Manage verified donor businesses, recipient charities, and system operators"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Action Header & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
            {['ALL', 'donor', 'recipient', 'admin', 'analyst'].map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all capitalize whitespace-nowrap ${
                  roleFilter === r
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {r === 'ALL' ? 'All Roles' : `${r}s`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                placeholder="Search user, email, org…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus-ring"
              />
              <Icons.Search className="w-4 h-4 text-slate-400 absolute left-3 top-2 pointer-events-none" />
            </div>
            <Button size="sm" onClick={() => setShowAddModal(true)} className="whitespace-nowrap">
              + Add Organization
            </Button>
          </div>
        </div>

        {/* Directory Table */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <Table columns={columns} data={filteredUsers} />
        </Card>
      </div>

      {/* Add User Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Register Verified Organization / User"
        subtitle="Onboard a new donor, charity shelter, or operator node"
        size="md"
      >
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Contact Representative Name"
              placeholder="e.g. Maria Gonzalez"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              required
            />
            <Input
              label="Organization / Company"
              placeholder="e.g. Metro Bakery Co."
              value={newUser.organization}
              onChange={(e) => setNewUser({ ...newUser, organization: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Email Address"
              type="email"
              placeholder="contact@company.org"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={newUser.phone}
              onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Assigned Platform Role
            </label>
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus-ring"
            >
              <option value="donor">Food Donor (Producer/Grocer)</option>
              <option value="recipient">Recipient Organization (Charity/Shelter)</option>
              <option value="analyst">Data & ESG Analyst</option>
              <option value="admin">Operations Administrator</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="outline" size="sm" type="button" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button size="sm" type="submit">
              Confirm & Issue Access Credentials
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminUsers;
