import React from 'react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormTextarea from './FormTextarea';
import { CRITERIA_NAMES } from "../../hooks/utils/nbaConstants";

const InstitutionDetailsForm = ({ formData, updateFormData }) => (
  <div className="space-y-5">
    <FormInput
      label="Institution Name *"
      value={formData.institutionName}
      onChange={(value) => updateFormData('institutionName', value)}
      required
    />
    
    <FormInput
      label="Program Name *"
      value={formData.programName}
      onChange={(value) => updateFormData('programName', value)}
      required
    />
    
    <FormInput
      label="Academic Year *"
      value={formData.academicYear}
      onChange={(value) => updateFormData('academicYear', value)}
      placeholder="e.g., 2023-24"
      required
    />
    
    <FormInput
      label="Head of Department"
      value={formData.hodName}
      onChange={(value) => updateFormData('hodName', value)}
    />
    
    <FormSelect
      label="Accreditation Type"
      value={formData.accreditationType}
      onChange={(value) => updateFormData('accreditationType', value)}
      options={ACCREDITATION_TYPES}
    />
    
    <FormTextarea
      label="Institution Vision"
      value={formData.institutionVision}
      onChange={(value) => updateFormData('institutionVision', value)}
      placeholder="Brief vision statement..."
    />
    
    <FormTextarea
      label="Institution Mission"
      value={formData.institutionMission}
      onChange={(value) => updateFormData('institutionMission', value)}
      placeholder="Brief mission statement..."
    />
  </div>
);

export default InstitutionDetailsForm;

