import React from 'react';
import { CRITERIA_NAMES } from "../../hooks/utils/nbaConstants";

const RatingGroup = ({ selectedValue, onChange, criterionIndex }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
    {RATINGS.map(rating => (
      <label key={rating.value} className="flex items-center space-x-2 cursor-pointer">
        <input
          type="radio"
          name={`criterion${criterionIndex}`}
          value={rating.value}
          checked={selectedValue === rating.value}
          onChange={(e) => onChange(e.target.value)}
          className="w-4 h-4 text-blue-600 focus:ring-blue-500 focus:ring-2"
        />
        <span className="text-sm text-gray-700">{rating.label}</span>
      </label>
    ))}
  </div>
);

export default RatingGroup;

