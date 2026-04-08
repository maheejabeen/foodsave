import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Table from '../../components/shared/Table';
import Modal from '../../components/shared/Modal';
import { donationsData, recipientsData } from '../../data/mockData';

const DonorHistory = () => {
  const { userRole } = useOutletContext();
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRecipientClick = (orgName) => {
    const recipient = recipientsData.find(r => r.orgName === orgName);
    setSelectedRecipient(recipient);
    setIsModalOpen(true);
  };

  const columns = [
    { header: 'Donation ID', accessor: 'id' },
    { header: 'Food Name', accessor: 'foodName' },
    { header: 'Quantity', accessor: 'quantity' },
    { header: 'Category', accessor: 'category' },
    {
      header: 'Recipient Organization',
      accessor: 'recipientOrg',
      render: (row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleRecipientClick(row.recipientOrg);
          }}
          className="text-primary-600 hover:text-primary-700 font-medium underline"
        >
          {row.recipientOrg}
        </button>
      )
    },
    { header: 'Contact Person', accessor: 'recipientContact' },
    { header: 'Phone', accessor: 'recipientPhone' },
    { header: 'Donation Date', accessor: 'donationDate' },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Delivered' ? 'success' : row.status === 'Pending' ? 'warning' : 'default'}>
          {row.status}
        </Badge>
      )
    },
    {
      header: 'Impact',
      accessor: 'impact',
      render: (row) => (
        <div className="text-xs">
          <div>{row.peopleFed} people fed</div>
          <div className="text-text-secondary">{row.foodSaved}kg saved</div>
        </div>
      )
    }
  ];

  return (
    <>
      <TopNavbar
        title="Donation History"
        subtitle="View all your donation records and impact"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card className="text-center">
            <div className="text-2xl font-bold text-primary-600">{donationsData.length}</div>
            <div className="text-sm text-text-secondary mt-1">Total Donations</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-success">{donationsData.filter(d => d.status === 'Delivered').length}</div>
            <div className="text-sm text-text-secondary mt-1">Delivered</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-warning">{donationsData.filter(d => d.status === 'Pending').length}</div>
            <div className="text-sm text-text-secondary mt-1">Pending</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-primary-600">{donationsData.reduce((sum, d) => sum + d.peopleFed, 0)}</div>
            <div className="text-sm text-text-secondary mt-1">People Fed</div>
          </Card>
        </div>

        <Card padding={false}>
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary">All Donations</h2>
          </div>
          <Table columns={columns} data={donationsData} />
        </Card>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Recipient Organization Details"
        size="lg"
      >
        {selectedRecipient && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-text-secondary">Organization Name</label>
                <p className="text-text-primary mt-1">{selectedRecipient.orgName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Contact Person</label>
                <p className="text-text-primary mt-1">{selectedRecipient.contactPerson}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Email</label>
                <p className="text-text-primary mt-1">{selectedRecipient.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Phone</label>
                <p className="text-text-primary mt-1">{selectedRecipient.phone}</p>
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium text-text-secondary">Address</label>
                <p className="text-text-primary mt-1">{selectedRecipient.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">{selectedRecipient.totalDonationsReceived}</div>
                <div className="text-xs text-text-secondary mt-1">Total Donations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">{selectedRecipient.totalFoodReceived}</div>
                <div className="text-xs text-text-secondary mt-1">Food Received</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{selectedRecipient.activeRequests}</div>
                <div className="text-xs text-text-secondary mt-1">Active Requests</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-text-primary">{selectedRecipient.lastDelivery}</div>
                <div className="text-xs text-text-secondary mt-1">Last Delivery</div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default DonorHistory;
