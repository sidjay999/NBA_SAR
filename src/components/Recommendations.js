import React from 'react';

const Recommendations = ({ percentage }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
      💡 RECOMMENDATIONS
    </h3>
    <div className="text-gray-700 text-justify">
      {percentage >= 75 ? (
        <div>
          <p className="mb-2">The program demonstrates excellent compliance with NBA standards. Continue the current best practices and consider the following for further enhancement:</p>
          <div className="space-y-1 ml-4">
            <p>• Maintain regular curriculum updates aligned with industry requirements</p>
            <p>• Strengthen industry-academia partnerships</p>
            <p>• Focus on continuous faculty development programs</p>
          </div>
        </div>
      ) : percentage >= 60 ? (
        <div>
          <p className="mb-2">The program shows good potential but requires improvement in the following areas:</p>
          <div className="space-y-1 ml-4">
            <p>• Address criteria scoring below 2 points</p>
            <p>• Enhance documentation and evidence collection</p>
            <p>• Strengthen program outcome assessment mechanisms</p>
            <p>• Improve industry collaboration and placement activities</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-2">The program requires significant improvement to meet NBA accreditation standards:</p>
          <div className="space-y-1 ml-4">
            <p>• Comprehensive review of all criteria with scores below 2</p>
            <p>• Immediate action plan for curriculum enhancement</p>
            <p>• Faculty development and recruitment initiatives</p>
            <p>• Infrastructure and facility upgrades</p>
            <p>• Student support and performance enhancement programs</p>
          </div>
        </div>
      )}
    </div>
  </div>
);

export default Recommendations;

