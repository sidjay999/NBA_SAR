import React from 'react';

const ScoreSummary = ({ totalScore, maxScore, percentage, recommendation }) => (
  <div 
    className="text-white p-6 rounded-xl text-center"
    style={{ background: `linear-gradient(135deg, ${recommendation.color}, ${recommendation.color}dd)` }}
  >
    <h3 className="text-xl font-bold mb-3">Overall Assessment Score</h3>
    <p className="text-3xl font-bold mb-2">{totalScore}/{maxScore} ({percentage}%)</p>
    <p className="text-lg mb-4">{recommendation.status}</p>
    <div className="bg-white/30 rounded-full h-3 overflow-hidden">
      <div 
        className="bg-white h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  </div>
);

export default ScoreSummary;

