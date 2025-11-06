import React from 'react';

const ExecutiveSummary = ({ report }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
      📋 EXECUTIVE SUMMARY
    </h3>
    <div className="space-y-3 text-gray-700 text-justify">
      <p>
        This Self Assessment Report (SAR) has been prepared for the {report.programName} program 
        at {report.institutionName} for the academic year {report.academicYear}. The assessment 
        covers all six NBA criteria with a comprehensive evaluation of the program's compliance 
        with accreditation standards.
      </p>
      <p>
        <strong>Overall Performance:</strong> The program scored {report.totalScore} out of {report.maxScore} points 
        ({report.percentage}%), indicating {report.recommendation.level.toLowerCase()}. {report.recommendation.status} 
        based on the current assessment.
      </p>
    </div>
  </div>
);

export default ExecutiveSummary;

