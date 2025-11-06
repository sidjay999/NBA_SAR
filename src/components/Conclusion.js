import React from 'react';

const Conclusion = ({ report }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
      📝 CONCLUSION
    </h3>
    <p className="text-gray-700 text-justify">
      This Self Assessment Report reflects the current status of the {report.programName} program 
      at {report.institutionName}. The assessment indicates {report.recommendation.level.toLowerCase()} and 
      the need for {report.percentage >= 75 ? 'maintaining excellence' : report.percentage >= 60 ? 'targeted improvements' : 'comprehensive reforms'} to 
      ensure sustained quality in engineering education.
    </p>
  </div>
);

export default Conclusion;

