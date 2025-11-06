import React from 'react';

const ReportFooter = ({ report }) => (
  <div>
    <div className="space-y-1 text-gray-700">
      <p><strong>Prepared by:</strong> {report.hodName || 'Not Specified'}</p>
      <p><strong>Date:</strong> {report.generatedDate}</p>
      <p><strong>Next Review:</strong> {report.academicYear.split('-')[1]}-{(parseInt(report.academicYear.split('-')[1]) + 1).toString().slice(-2)}</p>
    </div>
    
    <div className="text-center mt-8 p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl">
      <p className="text-lg font-semibold">NBA SAR Generator</p>
      <p className="text-sm opacity-90">Automated Self Assessment Report Generation System</p>
    </div>
  </div>
);

export default ReportFooter;

