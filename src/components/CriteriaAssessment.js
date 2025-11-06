import React from 'react';
import CriterionCard from './CriterionCard';

const CriteriaAssessment = ({ formData, criteriaNames, updateCriteria, updateComments }) => (
  <div className="mt-8">
    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-4 border-blue-500 pb-3">
      NBA Criteria Assessment
    </h2>
    
    <div className="space-y-6">
      {criteriaNames.map((criterionName, index) => (
        <CriterionCard
          key={index}
          index={index + 1}
          name={criterionName}
          selectedValue={formData.criteria[`criterion${index + 1}`]}
          comment={formData.comments[`c${index + 1}_comments`]}
          onRatingChange={(value) => updateCriteria(`criterion${index + 1}`, value)}
          onCommentChange={(value) => updateComments(`c${index + 1}_comments`, value)}
        />
      ))}
    </div>
  </div>
);

export default CriteriaAssessment;

