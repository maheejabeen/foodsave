import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Table from '../../components/shared/Table';
import { activityLogs } from '../../data/mockData';

const AdminActivityLogs = () => {
  const { userRole } = useOutletContext();
  const [filterRole, setFilterRole] = useState('all');

  const filteredLogs = filterRole === 'all' 
    ? activityLogs 
    : activityLogs.filter(log => log.userRole === filterRole);

  const columns = [
    { header: 'Log ID', accessor: 'id' },
    { header: 'User Name', accessor: 'userName' },
    {
      header: 'Role',
      accessor: 'userRole',
      render: (row) => (
        <Badge variant="primary" size="sm">
          {row.userRole}
        </Badge>
      )
    },
    { header: 'Action', accessor: 'action' },
    { header: 'Entity', accessor: 'entity' },
    {
      header: 'Timestamp',
      accessor: 'timestamp',
      render: (row) => new Date(row.timestamp).toLocaleString()
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Success' ? 'success' : 'error'} size="sm">
          {row.status}
        </Badge>
      )
    }
  ];

  return (
    <>
      <TopNavbar
        title="Activity Logs"
        subtitle="Monitor all system activities"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="flex gap-2">
          <button
            onClick={() => setFilterRole('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterRole === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-muted text-text-secondary hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterRole('donor')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterRole === 'donor'
                ? 'bg-primary-600 text-white'
                : 'bg-muted text-text-secondary hover:bg-gray-200'
            }`}
          >
            Donors
          </button>
          <button
            onClick={() => setFilterRole('recipient')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterRole === 'recipient'
                ? 'bg-primary-600 text-white'
                : 'bg-muted text-text-secondary hover:bg-gray-200'
            }`}
          >
            Recipients
          </button>
          <button
            onClick={() => setFilterRole('admin')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterRole === 'admin'
                ? 'bg-primary-600 text-white'
                : 'bg-muted text-text-secondary hover:bg-gray-200'
            }`}
          >
            Admins
          </button>
          <button
            onClick={() => setFilterRole('analyst')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterRole === 'analyst'
                ? 'bg-primary-600 text-white'
                : 'bg-muted text-text-secondary hover:bg-gray-200'
            }`}
          >
            Analysts
          </button>
        </div>

        <Card padding={false}>
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary">
              Activity Logs ({filteredLogs.length})
            </h2>
          </div>
          <Table columns={columns} data={filteredLogs} />
        </Card>
      </div>
    </>
  );
};

export default AdminActivityLogs;
