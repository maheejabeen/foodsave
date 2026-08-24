import React, { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Table from '../../components/shared/Table';
import Modal from '../../components/shared/Modal';
import { useToast } from '../../context/ToastContext';
import { getRequests, getDonations, updateDonationStatus } from '../../data/mockData';
import { getStatusBadgeVariant } from '../../utils/formatters';

const RecipientRequests = () => {
  const { userRole } = useOutletContext();
  const navigate = useNavigate();
  const { success } = useToast();

  const requests = getRequests();
  const inboundDonations = getDonations().filter((d) => ['IN_TRANSIT', 'RESERVED'].includes(d.status?.toUpperCase()));

  const [selectedInbound, setSelectedInbound] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleConfirmArrival = (id) => {
    updateDonationStatus(id, 'DELIVERED');
    setModalOpen(false);
    success(`Confirmed arrival for batch #${id}! Inventory added to kitchen stock.`);
  };

  const requestColumns = [
    {
      header: 'Request Ref',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-800">
          {row.id}
        </span>
      ),
    },
    {
      header: 'Food Category',
      accessor: 'foodType',
      render: (row) => <span className="font-bold text-slate-900">{row.foodType}</span>,
    },
    {
      header: 'Quantity Needed',
      accessor: 'quantityNeeded',
      render: (row) => <span className="font-semibold text-slate-700">{row.quantityNeeded}</span>,
    },
    {
      header: 'Beneficiaries',
      accessor: 'beneficiaries',
      render: (row) => <span className="text-emerald-700 font-bold">{row.beneficiaries} people</span>,
    },
    {
      header: 'Priority',
      accessor: 'urgency',
      render: (row) => (
        <Badge
          variant={row.urgency === 'urgent' ? 'error' : row.urgency === 'high' ? 'warning' : 'primary'}
          size="xs"
        >
          {row.urgency?.toUpperCase()}
        </Badge>
      ),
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
  ];

  return (
    <>
      <TopNavbar
        title="Active Claims & Request Tracker"
        subtitle="Monitor inbound volunteer courier units and active community meal requests"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 max-w-7xl mx-auto">
        {/* Inbound Couriers Live Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <span>🚚</span>
                <span>Inbound Couriers & Claim Deliveries ({inboundDonations.length})</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time transit telemetry from regional commercial donor kitchens
              </p>
            </div>
            <Button size="sm" onClick={() => navigate('/recipient/dashboard')}>
              Browse Marketplace →
            </Button>
          </div>

          {inboundDonations.length === 0 ? (
            <Card className="p-8 text-center text-slate-500">
              <span className="text-3xl block mb-2">📦</span>
              <p className="text-sm font-bold text-slate-700">No shipments currently in transit.</p>
              <p className="text-xs text-slate-400 mt-1">Claim surplus food from the marketplace to dispatch couriers.</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inboundDonations.map((item) => (
                <Card key={item.id} className="p-5 border-2 border-blue-500/20 bg-gradient-to-br from-white to-blue-50/20">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="info" size="xs" dot>
                      COURIER EN ROUTE
                    </Badge>
                    <span className="font-mono text-xs text-slate-400 font-bold">#{item.id}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 mb-1">{item.foodName}</h3>
                  <p className="text-xs text-slate-500 mb-3">
                    Quantity: <span className="font-bold text-slate-800">{item.quantity}</span> | Origin: <span className="font-semibold text-emerald-700">{item.donorName || 'Farm Partner'}</span>
                  </p>

                  <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Estimated Arrival:</span>
                      <span className="font-bold text-emerald-700">In 25 minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Storage Protection:</span>
                      <span className="font-medium text-slate-700">{item.storageType || 'Temperature Monitored'}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleConfirmArrival(item.id)}
                    >
                      Confirm Safe Delivery Arrival ✓
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedInbound(item);
                        setModalOpen(true);
                      }}
                    >
                      Tracker Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Broadcasted Urgent Requests Table */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Broadcasted Requests History
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Requirements broadcasted to regional food producers and grocers
              </p>
            </div>
            <Button size="sm" onClick={() => navigate('/recipient/requests')}>
              + New Requirement
            </Button>
          </div>
          <Table columns={requestColumns} data={requests} />
        </Card>
      </div>

      {/* Tracker Modal */}
      {selectedInbound && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={`Delivery Tracking: #${selectedInbound.id}`}
          subtitle="Real-time courier positioning and shipment manifest"
          size="md"
          footer={
            <Button size="sm" onClick={() => setModalOpen(false)}>
              Close Tracker
            </Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Food Item:</span>
                <span className="font-bold text-slate-900">{selectedInbound.foodName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Quantity:</span>
                <span className="font-bold text-slate-900">{selectedInbound.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Pickup Location:</span>
                <span className="text-slate-700">{selectedInbound.pickupAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Courier Unit:</span>
                <span className="text-emerald-700 font-bold">Dispatch Unit #4 (Volunteer Driver)</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 font-medium">
              📍 Courier is approximately 2.4 km away. Please ensure storage loading bay is unlocked.
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default RecipientRequests;
