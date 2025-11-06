import React from 'react';
import InstitutionDetailsForm from './InstitutionDetailsForm';
import CriteriaAssessment from './CriteriaAssessment';
import ActionButtons from './ActionButtons';

const FormSection = ({ 
  formData, 
  criteriaNames, 
  updateFormData, 
  updateCriteria, 
  updateComments, 
  generateReport, 
  clearForm, 
  isGenerating 
}) => (
  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl h-fit">
    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-4 border-blue-500 pb-3">
      Institution Details
    </h2>
    
    <InstitutionDetailsForm 
      formData={formData}
      updateFormData={updateFormData}
    />
    
    <CriteriaAssessment 
      formData={formData}
      criteriaNames={criteriaNames}
      updateCriteria={updateCriteria}
      updateComments={updateComments}
    />
    
    <ActionButtons 
      generateReport={generateReport}
      clearForm={clearForm}
      isGenerating={isGenerating}
    />
  </div>
);

export default FormSection;

