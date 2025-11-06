import React from 'react';

const ReportHeader = ({ report }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
      🏛️ SELF ASSESSMENT REPORT
    </h3>
    <div className="space-y-1 text-gray-700">
      <p><strong>Institution:</strong> {report.institutionName}</p>
      <p><strong>Program:</strong> {report.programName}</p>
      <p><strong>Academic Year:</strong> {report.academicYear}</p>
      <p><strong>Head of Department:</strong> {report.hodName || 'Not Specified'}</p>
      <p><strong>Accreditation Type:</strong> {report.accreditationType.toUpperCase()}</p>
      <p><strong>Report Generated:</strong> {report.generatedDate}</p>
    </div>
  </div>
);

export default ReportHeader;

