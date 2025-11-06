import React from 'react';

const ActionButtons = ({ generateReport, clearForm, isGenerating }) => (
  <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
    <button
      onClick={generateReport}
      disabled={isGenerating}
      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-blue-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isGenerating ? (
        <>
          Generating Report...
          <span className="inline-block ml-2 w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </>
      ) : (
        'Generate SAR Report'
      )}
    </button>
    
    <button
      onClick={clearForm}
      className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-gray-600 hover:to-gray-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
    >
      Clear Form
    </button>
  </div>
);

export default ActionButtons;

