import React from 'react';
import { Observation, RiskLevel } from '../types';
import Spinner from './Spinner';

const StatCard: React.FC<{ title: string; value: number | string; color: string }> = ({ title, value, color }) => {
  const bgClasses: { [key: string]: string } = {
    red: 'bg-red-100',
    green: 'bg-green-100',
    yellow: 'bg-yellow-100',
    blue: 'bg-blue-100',
  };
  const borderClasses: { [key: string]: string } = {
    red: 'border-red-300',
    green: 'border-green-300',
    yellow: 'border-yellow-300',
    blue: 'border-blue-300',
  };
  const textClasses: { [key: string]: string } = {
      red: 'text-red-600',
      green: 'text-green-600',
      yellow: 'text-yellow-600',
      blue: 'text-blue-600',
  };

  return (
      <div className={`p-4 rounded-lg shadow-lg flex-1 text-center backdrop-blur-sm border ${borderClasses[color] || 'border-gray-300'} ${bgClasses[color] || 'bg-gray-100'}`}>
          <p className={`text-3xl font-bold ${textClasses[color]}`}>{value}</p>
          <p className="text-sm font-medium text-gray-600 mt-1">{title}</p>
      </div>
  );
};

const RiskBadge: React.FC<{ level?: RiskLevel }> = ({ level }) => {
  if (!level) return <span className="px-2 py-1 text-xs font-semibold rounded-md bg-gray-200 text-gray-700">N/A</span>;
  
  const levelStyles: { [key in RiskLevel]: string } = {
    [RiskLevel.Low]: 'bg-green-100 text-green-800',
    [RiskLevel.Medium]: 'bg-yellow-100 text-yellow-800',
    [RiskLevel.High]: 'bg-red-100 text-red-800',
    [RiskLevel.Extreme]: 'bg-red-100 text-red-800',
  };
  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${levelStyles[level]}`}>
      {level === 'High' || level === 'Extreme' ? 'High' : level}
    </span>
  );
};

const StatusBadge: React.FC<{ status: 'Open' | 'Closed' }> = ({ status }) => {
  const isOpen = status === 'Open';
  const text = isOpen ? 'مفتوحة' : 'غغلقة';
  const classes = isOpen
    ? 'bg-yellow-100 text-yellow-800'
    : 'bg-green-100 text-green-800';
  
  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${classes}`}>
      {text}
    </span>
  );
};

interface LogTableProps {
  observations: Observation[];
  onBack: () => void;
  onNext: () => void;
}

const LogTable: React.FC<LogTableProps> = ({ observations, onBack, onNext }) => {
  const totalObservations = observations.length;
  const openObservations = observations.filter(o => o.status === 'Open').length;
  const closedObservations = totalObservations - openObservations;
  const highRisks = observations.filter(o => o.analysis && (o.analysis.risk_level === RiskLevel.High || o.analysis.risk_level === RiskLevel.Extreme)).length;

  const handlePrint = () => {
    window.print();
  };

  const formatReportDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const day = date.getDate();
      const month = date.toLocaleString('en-US', { month: 'short' });
      const year = date.getFullYear().toString().slice(-2);
      return `${day}-${month}-${year}`;
    } catch (e) {
      // Fallback for invalid date strings
      return isoString.split('T')[0];
    }
  };
  
  const handleSaveObservations = () => {
    const headers = [
      "Report #", "Date", "Reported By", "Location", "Area",
      "Subject", "Observation Details", "Corrective Action",
      "Responsible", "Risk Assessment", "Status"
    ];

    const csvRows = [headers.join(',')]; // Header row

    // Function to safely wrap CSV fields
    const escapeCsvField = (field: string) => `"${field.replace(/"/g, '""')}"`;

    observations.forEach((obs, index) => {
      const row = [
        `HSE-HAZ-${String(index + 1).padStart(4, '0')}`,
        escapeCsvField(formatReportDate(obs.date)),
        escapeCsvField(obs.reported_by),
        escapeCsvField(obs.location),
        escapeCsvField(obs.department || 'N/A'),
        escapeCsvField(obs.subject),
        escapeCsvField(obs.description),
        escapeCsvField(obs.proposed_corrective_action || 'N/A'),
        escapeCsvField(obs.analysis?.responsible_role || 'N/A'),
        escapeCsvField(obs.analysis?.risk_level || 'N/A'),
        escapeCsvField(obs.status)
      ];
      csvRows.push(row.join(','));
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'HSE_Action_Tracking_Report.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  if (observations.length === 0) {
    return (
      <div className="bg-transparent text-gray-800 h-full p-6" dir="rtl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">سجل الملاحظات</h1>
             <button onClick={onBack} className="bg-gray-200 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-300 transition">عودة</button>
          </div>
          <div className="text-center bg-white/50 p-12 rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-xl font-semibold">لا توجد ملاحظات مسجلة بعد</h2>
            <p className="mt-2 text-gray-500">ابدأ بإضافة ملاحظة جديدة من خلال لوحة "New Observation".</p>
          </div>
      </div>
    );
  }

  const reportDate = observations.length > 0 ? new Date(observations[0].date).toLocaleDateString('en-CA') : new Date().toLocaleDateString('en-CA');

  return (
    <div className="bg-transparent p-4 sm:p-6 text-gray-800 h-full overflow-y-auto" dir="rtl">
      {/* Information Panel */}
      <div id="non-printable-area">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">لوحة المعلومات</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="إجمالي الملاحظات" value={totalObservations} color="blue" />
            <StatCard title="ملاحظات مفتوحة" value={openObservations} color="yellow" />
            <StatCard title="ملاحظات مغلقة" value={closedObservations} color="green" />
            <StatCard title="مخاطر عالية" value={highRisks} color="red" />
        </div>
      </div>

      {/* Review Report */}
      <div className="mt-8">
        <div id="report-header" className="flex justify-between items-center mb-4 flex-wrap gap-y-4">
            <div className="flex items-center gap-2 flex-wrap">
                <button onClick={handlePrint} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    طباعة التقرير
                </button>
                <button onClick={handleSaveObservations} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                    Save Report
                </button>
                <button onClick={onBack} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition border border-gray-300">
                    عودة
                </button>
            </div>
            <h2 className="text-xl font-bold">تقرير المراجعة</h2>
        </div>
        
        <div id="printable-report" className="bg-white/70 backdrop-blur-md border border-gray-200 p-4 sm:p-6 rounded-lg shadow-xl">
          <div className="flex justify-between items-start pb-4 border-b border-gray-300 mb-4 flex-wrap gap-4">
            <div>
              <h3 className="text-lg font-bold">Action Tracking Record Report</h3>
            </div>
            <div className="text-left text-sm">
              <p>Date: {reportDate}</p>
              <p className="text-gray-500">Prepared by: Eng. Omar Qasim</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right table-fixed">
              <thead className="border-b-2 border-gray-300">
                <tr>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[6%]">رقم التقرير</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[6%]">التاريخ</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[8%]">المبلّغ</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[8%]">الموقع</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[6%]">المنطقة</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[10%]">الموضوع</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[20%]">تفاصيل الملاحظة</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[20%]">الإجراء التصحيحي</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[8%]">المسؤول</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[4%]">تقييم المخاطر</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 w-[4%]">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {observations.map((obs, index) => (
                  <tr key={obs.obs_id} className="border-b border-gray-200 hover:bg-green-50/50">
                    <td className="p-3 text-sm text-gray-700 align-top">{`HSE-HAZ-${String(index + 1).padStart(4, '0')}`}</td>
                    <td className="p-3 text-sm text-gray-700 align-top">{formatReportDate(obs.date)}</td>
                    <td className="p-3 text-sm text-gray-700 align-top break-words">{obs.reported_by}</td>
                    <td className="p-3 text-sm text-gray-700 align-top break-words">{obs.location}</td>
                    <td className="p-3 text-sm text-gray-700 align-top">{obs.department || 'N/A'}</td>
                    <td className="p-3 text-sm text-gray-700 align-top break-words">{obs.subject}</td>
                    <td className="p-3 text-sm text-gray-700 align-top break-words">{obs.description}</td>
                    <td className="p-3 text-sm text-gray-700 align-top break-words">{obs.proposed_corrective_action || 'N/A'}</td>
                    <td className="p-3 text-sm text-gray-700 align-top break-words">{obs.analysis?.responsible_role || 'N/A'}</td>
                    <td className="p-3 text-sm align-top"><RiskBadge level={obs.analysis?.risk_level} /></td>
                    <td className="p-3 text-sm align-top">
                      <StatusBadge status={obs.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex justify-end mt-4" id="non-printable-area">
          <button onClick={onNext} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
              التالي
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogTable;