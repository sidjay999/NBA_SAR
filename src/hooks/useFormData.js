import { useState } from 'react';

const initialFormData = {
  institutionName: '',
  programName: '',
  academicYear: '',
  hodName: '',
  accreditationType: 'tier1',
  institutionVision: '',
  institutionMission: '',
  criteria: {
    criterion1: 0,
    criterion2: 0,
    criterion3: 0,
    criterion4: 0,
    criterion5: 0,
    criterion6: 0
  },
  comments: {
    c1_comments: '',
    c2_comments: '',
    c3_comments: '',
    c4_comments: '',
    c5_comments: '',
    c6_comments: ''
  }
};

export const useFormData = () => {
  const [formData, setFormData] = useState(initialFormData);

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateCriteria = (criterionKey, value) => {
    setFormData(prev => ({
      ...prev,
      criteria: {
        ...prev.criteria,
        [criterionKey]: parseInt(value)
      }
    }));
  };

  const updateComments = (commentKey, value) => {
    setFormData(prev => ({
      ...prev,
      comments: {
        ...prev.comments,
        [commentKey]: value
      }
    }));
  };

  const clearForm = () => {
    if (window.confirm('Are you sure you want to clear all data?')) {
      setFormData(initialFormData);
      return true;
    }
    return false;
  };

  const validateForm = () => {
    return formData.institutionName.trim() && 
           formData.programName.trim() && 
           formData.academicYear.trim();
  };

  return {
    formData,
    updateFormData,
    updateCriteria,
    updateComments,
    clearForm,
    validateForm
  };
};

