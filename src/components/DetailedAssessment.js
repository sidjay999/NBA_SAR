import React from 'react';

const DetailedAssessment = ({ criteriaDetails }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
      📊 DETAILED CRITERION ASSESSMENT
    </h3>
    <div className="space-y-4">
      {criteriaDetails.map((criterion, index) => (
        <div
          key={index}
          className="p-4 rounded-lg border-l-4"
          style={{
            backgroundColor: '#f8f9fa',
            borderLeftColor: criterion.score >= 2 ? '#27ae60' : criterion.score >= 1 ? '#f39c12' : '#e74c3c'
          }}
        >
          <p className="font-semibold text-gray-800">Criterion {index + 1}: {criterion.name}</p>
          <p className="text-gray-700"><strong>Score:</strong> {criterion.score}/3 - {criterion.rating}</p>
          <p className="text-gray-700"><strong>Assessment Comments:</strong> {criterion.comments}</p>
        </div>
      ))}
    </div>
  </div>
);

export default DetailedAssessment;

