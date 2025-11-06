import React from 'react';
import { useFormData } from '../hooks/useFormData';
import { useReportGenerator } from '../hooks/useReportGenerator';
import { CRITERIA_NAMES } from "../../hooks/utils/nbaConstants";
import Header from './Header';
import FormSection from './FormSection';
import ReportSection from './ReportSection';

const NbaSarGenerator = () => {
  const {
    formData,
    updateFormData,
    updateCriteria,
    updateComments,
    clearForm,
    validateForm
  } = useFormData();

  const {
    report,
    isGenerating,
    generateReport,
    clearReport
  } = useReportGenerator();

  const handleGenerateReport = () => {
    generateReport(formData, validateForm);
  };

  const handleClearForm = () => {
    if (clearForm()) {
      clearReport();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <FormSection 
            formData={formData}
            criteriaNames={CRITERIA_NAMES}
            updateFormData={updateFormData}
            updateCriteria={updateCriteria}
            updateComments={updateComments}
            generateReport={handleGenerateReport}
            clearForm={handleClearForm}
            isGenerating={isGenerating}
          />
          
          <ReportSection report={report} />
        </div>
      </div>
    </div>
  );
};

export default NbaSarGenerator;

