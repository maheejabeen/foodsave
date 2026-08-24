import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopNavbar from '../../components/TopNavbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { Icons } from '../../components/Icons';
import { useToast } from '../../context/ToastContext';

const AdminReports = () => {
  const { userRole } = useOutletContext();
  const { success } = useToast();
  const [selectedCycle, setSelectedCycle] = useState('2024-Q1');

  const reportPresets = [
    {
      id: 'RPT-ESG-01',
      title: 'Municipal ESG & Carbon Offset Audit',
      desc: 'Aggregated landfill diversion, methane avert calculation, and virtual water savings certified under GHG Protocol Scope 3.',
      period: 'Q1 2024 (Jan - Mar)',
      fileType: 'PDF + CSV',
      status: 'Ready',
      size: '2.4 MB',
      icon: '🌍',
    },
    {
      id: 'RPT-TAX-02',
      title: 'Donor Corporate Tax Exemption Ledger',
      desc: 'Itemized donation receipts with fair-market-value calculations for all registered commercial restaurant and grocery donors.',
      period: 'Annual Fiscal 2023-2024',
      fileType: 'PDF',
      status: 'Ready',
      size: '4.8 MB',
      icon: '📜',
    },
    {
      id: 'RPT-CHAR-03',
      title: 'Charity Nutrition & Beneficiary Ingestion Report',
      desc: 'Total dietary distributions across all 48 local soup kitchens, food banks, and youth shelters.',
      period: 'Monthly (January 2024)',
      fileType: 'CSV',
      status: 'Ready',
      size: '1.1 MB',
      icon: '🍽️',
    },
    {
      id: 'RPT-OPS-04',
      title: 'Logistics SLA & Cold-Chain Compliance Audit',
      desc: 'Courier pickup latency analysis, temperature control adherence, and delivery route optimization efficiency benchmarks.',
      period: 'Weekly Rolling',
      fileType: 'PDF + JSON',
      status: 'Ready',
      size: '3.6 MB',
      icon: '🚚',
    },
  ];

  const handleDownload = (report) => {
    success(`Downloading ${report.title} (${report.fileType})`);
  };

  return (
    <>
      <TopNavbar
        title="Automated ESG & Compliance Reports"
        subtitle="Generate certified municipal environmental audit statements and donor tax deduction manifests"
        userRole={userRole}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-soft">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Compliance Statement Generator</h2>
            <p className="text-xs text-slate-500 mt-0.5">Select reporting fiscal cycle and export certified documentation</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedCycle}
              onChange={(e) => setSelectedCycle(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus-ring"
            >
              <option value="2024-Q1">Cycle: 2024 Q1 (Current)</option>
              <option value="2023-Q4">Cycle: 2023 Q4</option>
              <option value="2023-ANNUAL">Annual 2023 Summary</option>
            </select>
            <Button size="sm" onClick={() => success('Compiled global municipal statement for ' + selectedCycle)}>
              Generate Custom Bundle →
            </Button>
          </div>
        </div>

        {/* Report Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportPresets.map((r) => (
            <Card key={r.id} hover className="flex flex-col justify-between p-6 space-y-5">
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-3xl">{r.icon}</span>
                  <Badge variant="success" size="xs">
                    {r.status}
                  </Badge>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mb-1 leading-snug">
                  {r.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{r.desc}</p>

                <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1 border border-slate-100 font-medium text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Coverage Cycle:</span>
                    <span>{r.period}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Output Formats:</span>
                    <span className="font-bold text-emerald-800">{r.fileType} ({r.size})</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-mono text-xs text-slate-400 font-bold">{r.id}</span>
                <Button size="sm" variant="outline" onClick={() => handleDownload(r)}>
                  <Icons.Download className="w-4 h-4" />
                  <span>Download Statement</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminReports;
