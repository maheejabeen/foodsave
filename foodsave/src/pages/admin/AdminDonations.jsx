import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Table from '../../components/shared/Table';
import Modal from '../../components/shared/Modal';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';
import { getDonations, updateDonationStatus } from '../../data/mockData';
import { getStatusBadgeVariant } from '../../utils/formatters';

const AdminDonations = () => {
  const { userRole } = useOutletContext();
  const { success } = useToast();
  const [donations, setDonations] = useState(getDonations());
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleStatusChange = (id, newStatus) => {
    const updated = updateDonationStatus(id, newStatus);
    setDonations(updated);
    if (selectedDonation?.id === id) {
      setSelectedDonation((prev) => ({ ...prev, status: newStatus }));
    }
    success(`Donation #${id} status manually changed to ${newStatus}`);
  };

  const filtered = donations.filter((d) => {
    const matchesSearch =
      d.foodName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.donorName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.recipientOrg?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.id?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'ALL' || d.status?.toUpperCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      header: 'ID Ref',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-800">
          {row.id}
        </span>
      ),
    },
    {
      header: 'Food Item',
      accessor: 'foodName',
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900 leading-tight">{row.foodName}</p>
          <p className="text-xs text-slate-400 mt-0.5">{row.quantity} · {row.category}</p>
        </div>
      ),
    },
    {
      header: 'Donor Source',
      accessor: 'donorName',
      render: (row) => <span className="font-semibold text-slate-800">{row.donorName || 'Farm Source'}</span>,
    },
    {
      header: 'Recipient Destination',
      accessor: 'recipientOrg',
      render: (row) => (
        <span className="text-xs font-medium text-slate-600">
          {row.recipientOrg || 'Open Market Listing'}
        </span>
      ),
    },
    {
      header: 'Moderation Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={getStatusBadgeVariant(row.status)} size="xs" dot>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (row) => (
        <Button
          size="xs"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedDonation(row);
            setModalOpen(true);
          }}
        >
          Moderate
        </Button>
      ),
    },
  ];

  return (
    <>
      <TopNavbar
        title="Global Donation Inventory Moderation"
        subtitle="Supervise supply availability, assign regional volunteer dispatch units, and override state transitions"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Controls Strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
            {['ALL', 'AVAILABLE', 'IN_TRANSIT', 'DELIVERED', 'EXPIRED'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  statusFilter === s
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s === 'ALL' ? 'All Listings' : s.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Search donor, item, ID…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus-ring"
            />
            <Icons.Search className="w-4 h-4 text-slate-400 absolute left-3 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Table */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <Table columns={columns} data={filtered} />
        </Card>
      </div>

      {/* Moderation Modal */}
      {selectedDonation && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={`Moderation Panel: #${selectedDonation.id}`}
          subtitle="Administrative override and logistics coordination"
          size="md"
          footer={
            <Button size="sm" onClick={() => setModalOpen(false)}>
              Close Panel
            </Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Food Description:</span>
                <span className="font-bold text-slate-900">{selectedDonation.foodName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Batch Quantity:</span>
                <span className="font-bold text-slate-900">{selectedDonation.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Pickup Location:</span>
                <span className="text-slate-700">{selectedDonation.pickupAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Current State:</span>
                <Badge variant={getStatusBadgeVariant(selectedDonation.status)} size="xs" dot>
                  {selectedDonation.status}
                </Badge>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Override Pipeline State
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleStatusChange(selectedDonation.id, 'AVAILABLE')}
                  className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold hover:bg-emerald-100"
                >
                  Set Available
                </button>
                <button
                  onClick={() => handleStatusChange(selectedDonation.id, 'IN_TRANSIT')}
                  className="p-2 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 font-bold hover:bg-blue-100"
                >
                  Dispatch Transit
                </button>
                <button
                  onClick={() => handleStatusChange(selectedDonation.id, 'DELIVERED')}
                  className="p-2 rounded-xl bg-purple-50 text-purple-800 border border-purple-200 font-bold hover:bg-purple-100"
                >
                  Mark Delivered
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default AdminDonations;
