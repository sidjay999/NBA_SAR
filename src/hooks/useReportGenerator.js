import { useState } from 'react';
import { createReportData, getAccreditationRecommendation } from './utils/reportUtils';

export const useReportGenerator = () => {
  const [report, setReport] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = (formData, validateForm) => {
    if (!validateForm()) {
      alert('Please fill all required fields marked with *');
      return;
    }

    setIsGenerating(true);
    
    // Simulate report generation delay
    setTimeout(() => {
      const reportData = createReportData(formData);
      setReport(reportData);
      setIsGenerating(false);
    }, 1500);
  };

  const clearReport = () => {
    setReport(null);
  };

  return {
    report,
    isGenerating,
    generateReport,
    clearReport
  };
};

