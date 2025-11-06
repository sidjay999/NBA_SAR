import React from 'react';
import RatingGroup from './RatingGroup';

const CriterionCard = ({ index, name, selectedValue, comment, onRatingChange, onCommentChange }) => (
  <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300 hover:translate-x-1">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">
      Criterion {index}: {name}
    </h3>
    
    <RatingGroup
      selectedValue={selectedValue}
      onChange={onRatingChange}
      criterionIndex={index}
    />
    
    <textarea
      value={comment}
      onChange={(e) => onCommentChange(e.target.value)}
      placeholder={`Comments for Criterion ${index}...`}
      className="w-full mt-4 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 resize-vertical"
      rows={3}
    />
  </div>
);

export default CriterionCard;

