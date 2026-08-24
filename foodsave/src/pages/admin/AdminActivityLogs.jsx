import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Table from '../../components/shared/Table';
import Modal from '../../components/shared/Modal';
import { Icons } from '../../components/Icons';
import { getActivityLogs } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';

const AdminActivityLogs = () => {
  const { userRole } = useOutletContext();
  const [logs] = useState(getActivityLogs());
  const [filterRole, setFilterRole] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredLogs = logs.filter((log) => {
    const matchesRole = filterRole === 'all' || log.userRole?.toLowerCase() === filterRole.toLowerCase();
    const matchesSearch =
      log.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entity?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const columns = [
    {
      header: 'Log ID',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-800">
          {row.id}
        </span>
      ),
    },
    {
      header: 'Initiator / User',
      accessor: 'userName',
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900 leading-tight">{row.userName}</p>
          <Badge
            variant={
              row.userRole === 'admin'
                ? 'purple'
                : row.userRole === 'donor'
                ? 'primary'
                : row.userRole === 'recipient'
                ? 'info'
                : 'warning'
            }
            size="xs"
            className="mt-1"
          >
            {row.userRole?.toUpperCase()}
          </Badge>
        </div>
      ),
    },
    {
      header: 'Action Taken',
      accessor: 'action',
      render: (row) => <span className="font-semibold text-slate-800 text-xs">{row.action}</span>,
    },
    {
      header: 'Target Entity',
      accessor: 'entity',
      render: (row) => (
        <span className="font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          {row.entity}
        </span>
      ),
    },
    {
      header: 'Timestamp',
      accessor: 'timestamp',
      render: (row) => (
        <span className="text-xs text-slate-500 font-medium">{formatDateTime(row.timestamp)}</span>
      ),
    },
    {
      header: 'Audit State',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Success' ? 'success' : 'error'} size="xs" dot>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Details',
      accessor: 'details',
      render: (row) => (
        <Button
          size="xs"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedLog(row);
            setModalOpen(true);
          }}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <>
      <TopNavbar
        title="Platform Security & Compliance Audit Log"
        subtitle="Immutable timestamped record of all transactions, claims, and administrative actions"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
            {['all', 'donor', 'recipient', 'admin', 'analyst'].map((r) => (
              <button
                key={r}
                onClick={() => setFilterRole(r)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all capitalize whitespace-nowrap ${
                  filterRole === r
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {r === 'all' ? 'All Roles' : `${r}s`}
              </button>
            ))}
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Search user, action, entity…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus-ring"
            />
            <Icons.Search className="w-4 h-4 text-slate-400 absolute left-3 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Table */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <Table columns={columns} data={filteredLogs} />
        </Card>
      </div>

      {/* Log Detail Modal */}
      {selectedLog && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={`Audit Payload: #${selectedLog.id}`}
          subtitle="Cryptographically logged system event details"
          size="md"
          footer={
            <Button size="sm" onClick={() => setModalOpen(false)}>
              Close Payload
            </Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Initiating Account:</span>
                <span className="font-bold text-slate-900">{selectedLog.userName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Action:</span>
                <span className="font-bold text-emerald-800">{selectedLog.action}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Target Entity:</span>
                <span className="font-mono text-slate-800">{selectedLog.entity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Exact Timestamp:</span>
                <span className="text-slate-700">{selectedLog.timestamp}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Event Payload & Telemetry
              </span>
              <p className="p-3 bg-slate-900 text-emerald-400 font-mono rounded-xl text-xs leading-relaxed overflow-x-auto">
                {selectedLog.details || 'Standard transactional payload executed and verified.'}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default AdminActivityLogs;
