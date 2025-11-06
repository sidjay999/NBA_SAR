import React from 'react';
import ReportContent from './ReportContent';
import EmptyReport from './EmptyReport';

const ReportSection = ({ report }) => (
  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-4 border-green-500 pb-3">
      Generated SAR Report
    </h2>
    
    <div className="max-h-[600px] overflow-y-auto">
      {report ? <ReportContent report={report} /> : <EmptyReport />}
    </div>
  </div>
);

export default ReportSection;

