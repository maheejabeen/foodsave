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

const RecipientHistory = () => {
  const { userRole } = useOutletContext();
  const { success } = useToast();
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Filter donations received by charities
  const receivedHistory = getDonations();

  const columns = [
    {
      header: 'Shipment ID',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-800">
          {row.id}
        </span>
      ),
    },
    {
      header: 'Food Description',
      accessor: 'foodName',
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900 leading-tight">{row.foodName}</p>
          <p className="text-xs text-slate-400 mt-0.5">{row.quantity} · {row.category}</p>
        </div>
      ),
    },
    {
      header: 'Donor Partner',
      accessor: 'donorName',
      render: (row) => <span className="font-semibold text-emerald-800">{row.donorName || 'Farm Producer'}</span>,
    },
    {
      header: 'Received Date',
      accessor: 'donationDate',
      render: (row) => <span className="text-xs text-slate-600 font-medium">{row.donationDate}</span>,
    },
    {
      header: 'Fulfillment Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={getStatusBadgeVariant(row.status)} size="xs" dot>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Beneficiaries',
      accessor: 'peopleFed',
      render: (row) => (
        <span className="font-bold text-emerald-700 text-xs">
          {row.peopleFed || 45} meals distributed
        </span>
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
            setSelectedItem(row);
            setModalOpen(true);
          }}
        >
          View Receipt
        </Button>
      ),
    },
  ];

  return (
    <>
      <TopNavbar
        title="Received Food Ledger & Impact History"
        subtitle="Complete record of all nutritional deliveries received by your non-profit organization"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-slate-900">1,250 kg</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">Total Food Received</p>
          </Card>
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-emerald-600">2,500+</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">Meals Distributed</p>
          </Card>
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-blue-600">12</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">Donor Partners</p>
          </Card>
          <Card className="text-center p-4">
            <p className="text-2xl font-extrabold text-purple-600">$7,250</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">Budget Saved</p>
          </Card>
        </div>

        {/* Ledger Table */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Fulfillment History Log
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Archived logs of safe food distributions and partner acknowledgments
              </p>
            </div>
            <Button
              size="xs"
              variant="outline"
              onClick={() => success('Exported full charity reception statement (PDF)')}
            >
              <Icons.Download className="w-3.5 h-3.5" />
              <span>Export Reception Log</span>
            </Button>
          </div>
          <Table columns={columns} data={receivedHistory} />
        </Card>
      </div>

      {/* Modal */}
      {selectedItem && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={`Delivery Receipt: #${selectedItem.id}`}
          subtitle="Non-profit nutritional intake confirmation record"
          size="md"
          footer={
            <Button size="sm" onClick={() => setModalOpen(false)}>
              Close
            </Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-400 font-bold uppercase block">Item Description</span>
                <span className="font-bold text-slate-900 text-sm">{selectedItem.foodName}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Quantity</span>
                <span className="font-bold text-slate-900 text-sm">{selectedItem.quantity}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Donor Supplier</span>
                <span className="font-semibold text-emerald-800">{selectedItem.donorName}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Estimated Meals</span>
                <span className="font-bold text-emerald-700">{selectedItem.peopleFed || 45} Meals</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-900 text-xs">
              ✓ Quality inspection verified by recipient receiving coordinator upon delivery.
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default RecipientHistory;
