import React from 'react';

const FormInput = ({ label, value, onChange, placeholder, required, type = 'text' }) => (
  <div className="form-group">
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
      required={required}
    />
  </div>
);

export default FormInput;

