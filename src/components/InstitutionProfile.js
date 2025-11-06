import React from 'react';

const InstitutionProfile = ({ report }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
      🎯 INSTITUTION PROFILE
    </h3>
    <div className="space-y-2 text-gray-700">
      <p><strong>Vision:</strong> {report.institutionVision || 'Vision statement to be defined'}</p>
      <p><strong>Mission:</strong> {report.institutionMission || 'Mission statement to be defined'}</p>
    </div>
  </div>
);

export default InstitutionProfile;

