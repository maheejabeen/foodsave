import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Table from '../../components/shared/Table';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';
import { getDonations } from '../../data/mockData';

const AnalystReports = () => {
  const { userRole } = useOutletContext();
  const { success } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedMetric, setSelectedMetric] = useState('ALL');

  const donations = getDonations();

  const handleExport = (format) => {
    success(`Compiled & Exported Custom Dataset (${format})`);
  };

  const previewColumns = [
    {
      header: 'Batch ID',
      accessor: 'id',
      render: (row) => <span className="font-mono text-xs font-bold text-slate-800">{row.id}</span>,
    },
    {
      header: 'Food Category',
      accessor: 'category',
      render: (row) => <span className="font-bold text-xs text-slate-900">{row.category}</span>,
    },
    {
      header: 'Volume (Kg)',
      accessor: 'foodSaved',
      render: (row) => <span className="font-bold text-xs text-emerald-700">{row.foodSaved || 25} kg</span>,
    },
    {
      header: 'CO2e Offset (Kg)',
      accessor: 'co2OffsetKg',
      render: (row) => <span className="font-bold text-xs text-teal-700">{row.co2OffsetKg || 62.5} kg</span>,
    },
    {
      header: 'Meals Equivalence',
      accessor: 'peopleFed',
      render: (row) => <span className="text-xs text-slate-700 font-semibold">{row.peopleFed || 50} Meals</span>,
    },
  ];

  return (
    <>
      <TopNavbar
        title="Custom Dataset Query Builder & Exporter"
        subtitle="Extract multi-dimensional sustainability matrices for ESG compliance audits and municipal carbon registries"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Query Filters */}
        <Card className="p-6 space-y-4 shadow-soft">
          <h3 className="text-base font-extrabold text-slate-900">
            Query Matrix Parameters
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Food Category Stream
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus-ring"
              >
                <option value="ALL">All Categories</option>
                <option value="Vegetables">Vegetables & Produce</option>
                <option value="Bakery">Bakery & Grains</option>
                <option value="Prepared Meals">Prepared Meals</option>
                <option value="Dairy">Dairy Products</option>
                <option value="Canned Goods">Canned Goods</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Metric Aggregation Type
              </label>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus-ring"
              >
                <option value="ALL">All Core Metrics (Kg, Meals, CO2e)</option>
                <option value="CARBON">Carbon Footprint / Methane Offset</option>
                <option value="NUTRITION">Nutritional Distribution Volume</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Time Interval Window
              </label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus-ring">
                <option>Trailing 30 Days (Rolling)</option>
                <option>Current Fiscal Quarter (2024 Q1)</option>
                <option>Year-to-Date (YTD 2024)</option>
                <option>All Historical Records</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <span className="text-xs text-slate-500 font-semibold">
              Query matched <span className="font-bold text-slate-900">{donations.length} records</span> ({donations.reduce((a,c) => a + (c.foodSaved || 25), 0)} kg total)
            </span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => handleExport('CSV')}>
                <Icons.Download className="w-4 h-4" />
                <span>Export CSV</span>
              </Button>
              <Button size="sm" onClick={() => handleExport('JSON')}>
                <span>Export JSON Payload →</span>
              </Button>
            </div>
          </div>
        </Card>

        {/* Query Result Preview Table */}
        <Card padding={false} className="overflow-hidden shadow-medium">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Query Dataset Preview</h3>
            <Badge variant="primary" size="xs">Live DB Mirror</Badge>
          </div>
          <Table columns={previewColumns} data={donations} />
        </Card>
      </div>
    </>
  );
};

export default AnalystReports;
