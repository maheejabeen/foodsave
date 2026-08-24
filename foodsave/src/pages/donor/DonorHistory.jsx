import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Table from '../../components/shared/Table';
import Modal from '../../components/shared/Modal';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';
import { getDonations } from '../../data/mockData';
import { getStatusBadgeVariant } from '../../utils/formatters';

const DonorHistory = () => {
  const { userRole } = useOutletContext();
  const { info } = useToast();
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const donations = getDonations();

  const filteredData = donations.filter((d) => {
    const matchesSearch =
      d.foodName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.recipientOrg?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'ALL' || d.status?.toUpperCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRowClick = (donation) => {
    setSelectedDonation(donation);
    setIsModalOpen(true);
  };

  const handlePrintReceipt = () => {
    info(`Generated Tax-Deductible Donation Certificate for ${selectedDonation?.id}`);
  };

  const columns = [
    {
      header: 'Donation Ref',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono font-bold text-xs text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
          {row.id}
        </span>
      ),
    },
    {
      header: 'Food Item & Specs',
      accessor: 'foodName',
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900 leading-tight">{row.foodName}</p>
          <p className="text-xs text-slate-400 mt-0.5">{row.quantity} · {row.category}</p>
        </div>
      ),
    },
    {
      header: 'Recipient / Charity',
      accessor: 'recipientOrg',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-800">{row.recipientOrg || 'Open Market Listing'}</p>
          <p className="text-xs text-slate-400">{row.recipientContact || 'Pending Claim'}</p>
        </div>
      ),
    },
    {
      header: 'Logged Date',
      accessor: 'donationDate',
      render: (row) => <span className="text-xs text-slate-600 font-medium">{row.donationDate}</span>,
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={getStatusBadgeVariant(row.status)} size="xs" dot>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Community Impact',
      accessor: 'impact',
      render: (row) => (
        <div className="text-xs">
          <span className="font-bold text-emerald-700">{row.peopleFed || 30} fed</span>
          <span className="text-slate-400 block">{row.co2OffsetKg || 50} kg CO2e saved</span>
        </div>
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
            handleRowClick(row);
          }}
        >
          Audit
        </Button>
      ),
    },
  ];

  return (
    <>
      <TopNavbar
        title="Donation Ledger & Audit"
        subtitle="Complete cryptographic record of all food surplus transfers and carbon certificates"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Quick Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-slate-900">{donations.length}</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">Total Batches</p>
          </Card>
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-emerald-600">
              {donations.filter((d) => ['DELIVERED', 'COMPLETED'].includes(d.status?.toUpperCase())).length}
            </p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">Delivered</p>
          </Card>
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-amber-600">
              {donations.filter((d) => ['AVAILABLE', 'RESERVED', 'IN_TRANSIT'].includes(d.status?.toUpperCase())).length}
            </p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">In Progress</p>
          </Card>
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-teal-600">
              {donations.reduce((sum, d) => sum + (d.peopleFed || 30), 0)}
            </p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">People Fed</p>
          </Card>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
            {['ALL', 'AVAILABLE', 'IN_TRANSIT', 'DELIVERED'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  statusFilter === s
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s === 'ALL' ? 'All Batches' : s.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Search item, ID, recipient…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus-ring"
            />
            <Icons.Search className="w-4 h-4 text-slate-400 absolute left-3 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Table View */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <Table columns={columns} data={filteredData} onRowClick={handleRowClick} />
        </Card>
      </div>

      {/* Detailed Modal with Delivery Stepper & Receipt Generator */}
      {selectedDonation && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Donation Record Manifest: #${selectedDonation.id}`}
          subtitle="Cryptographically verified food redistribution audit certificate"
          size="lg"
          footer={
            <div className="flex items-center gap-3">
              <Button size="sm" variant="outline" onClick={handlePrintReceipt}>
                <Icons.Download className="w-4 h-4" />
                <span>Export Tax Receipt (PDF)</span>
              </Button>
              <Button size="sm" onClick={() => setIsModalOpen(false)}>
                Dismiss
              </Button>
            </div>
          }
        >
          <div className="space-y-6">
            {/* Delivery Stepper */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Logistics & Verification Stepper
              </p>
              <div className="flex items-center justify-between text-xs font-bold">
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center">✓</div>
                  <span className="mt-1 text-slate-800">1. Listed</span>
                </div>
                <div className="h-0.5 flex-1 bg-emerald-500 mx-2" />
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center">✓</div>
                  <span className="mt-1 text-slate-800">2. Claimed</span>
                </div>
                <div className="h-0.5 flex-1 bg-emerald-500 mx-2" />
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center">✓</div>
                  <span className="mt-1 text-slate-800">3. In Transit</span>
                </div>
                <div className="h-0.5 flex-1 bg-emerald-500 mx-2" />
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center">✓</div>
                  <span className="mt-1 text-slate-800">4. Delivered</span>
                </div>
              </div>
            </div>

            {/* Manifest Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Food Name</span>
                <span className="font-bold text-sm text-slate-900">{selectedDonation.foodName}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Quantity</span>
                <span className="font-bold text-sm text-slate-900">{selectedDonation.quantity}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Category</span>
                <span className="font-bold text-sm text-slate-900">{selectedDonation.category}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Recipient Charity</span>
                <span className="font-bold text-sm text-slate-900">{selectedDonation.recipientOrg || 'Hope Kitchen'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Contact Person</span>
                <span className="font-bold text-sm text-slate-900">{selectedDonation.recipientContact || 'Sarah Johnson'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Impact Assessment</span>
                <span className="font-bold text-sm text-emerald-700">{selectedDonation.peopleFed || 30} Meals / {selectedDonation.co2OffsetKg || 50}kg CO2e</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 text-xs text-slate-700 leading-relaxed">
              <span className="font-bold text-emerald-950 block mb-1">Handling & Dietary Notes:</span>
              {selectedDonation.notes || 'Packed in food-grade insulated crates with cold chain monitoring.'}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default DonorHistory;
