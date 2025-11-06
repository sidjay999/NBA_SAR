import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    institutionName: '',
    programName: '',
    academicYear: '',
    hodName: '',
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
  });

  const [report, setReport] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const criteriaNames = [
    'Vision, Mission and Program Educational Objectives',
    'Program Curriculum and Teaching-Learning Process',
    'Course Outcomes and Program Outcomes',
    'Students Performance',
    'Faculty Information and Contributions',
    'Facilities and Technical Support'
  ];

  const ratings = [
    { value: 3, label: 'Exceeds (3)' },
    { value: 2, label: 'Meets (2)' },
    { value: 1, label: 'Partially Meets (1)' },
    { value: 0, label: 'Does not Meet (0)' }
  ];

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

  const generateReport = () => {
    if (!formData.institutionName.trim() || !formData.programName.trim() || !formData.academicYear.trim()) {
      alert('Please fill in all required fields (Institution Name, Program Name, Academic Year)');
      return;
    }

    setIsGenerating(true);
    
    // Simulate report generation
    setTimeout(() => {
      const reportContent = `
NATIONAL BOARD OF ACCREDITATION
SELF-ASSESSMENT REPORT

Institution: ${formData.institutionName}
Program: ${formData.programName}
Academic Year: ${formData.academicYear}
Head of Department: ${formData.hodName}

VISION:
${formData.institutionVision}

MISSION:
${formData.institutionMission}

CRITERIA ASSESSMENT:
${criteriaNames.map((name, index) => `
Criterion ${index + 1}: ${name}
Rating: ${ratings.find(r => r.value === formData.criteria[`criterion${index + 1}`])?.label || 'Not Rated'}
Comments: ${formData.comments[`c${index + 1}_comments`] || 'No comments provided'}
`).join('\n')}

TOTAL SCORE: ${Object.values(formData.criteria).reduce((sum, score) => sum + score, 0)}/18

Generated on: ${new Date().toLocaleDateString()}
      `;
      
      setReport(reportContent);
      setIsGenerating(false);
    }, 1500);
  };

  const clearForm = () => {
    if (window.confirm('Are you sure you want to clear all data?')) {
      setFormData({
        institutionName: '',
        programName: '',
        academicYear: '',
        hodName: '',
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
      });
      setReport(null);
    }
  };

  return (
    <div className="App">
      <div className="container">
        {/* Header */}
        <div className="header">
          <h1>🎓 NBA SAR Generator</h1>
          <p>Self Assessment Report Generator for National Board of Accreditation</p>
        </div>

        <div className="main-content">
          {/* Form Section */}
          <div className="form-section">
            <h2>Institution Details</h2>
            
            <div className="form-group">
              <label>Institution Name *</label>
              <input
                type="text"
                value={formData.institutionName}
                onChange={(e) => updateFormData('institutionName', e.target.value)}
                placeholder="Enter institution name"
              />
            </div>

            <div className="form-group">
              <label>Program Name *</label>
              <input
                type="text"
                value={formData.programName}
                onChange={(e) => updateFormData('programName', e.target.value)}
                placeholder="Enter program name"
              />
            </div>

            <div className="form-group">
              <label>Academic Year *</label>
              <input
                type="text"
                value={formData.academicYear}
                onChange={(e) => updateFormData('academicYear', e.target.value)}
                placeholder="e.g., 2023-24"
              />
            </div>

            <div className="form-group">
              <label>Head of Department</label>
              <input
                type="text"
                value={formData.hodName}
                onChange={(e) => updateFormData('hodName', e.target.value)}
                placeholder="Enter HOD name"
              />
            </div>

            <div className="form-group">
              <label>Institution Vision</label>
              <textarea
                value={formData.institutionVision}
                onChange={(e) => updateFormData('institutionVision', e.target.value)}
                placeholder="Enter institution vision"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Institution Mission</label>
              <textarea
                value={formData.institutionMission}
                onChange={(e) => updateFormData('institutionMission', e.target.value)}
                placeholder="Enter institution mission"
                rows="3"
              />
            </div>

            {/* Criteria Assessment */}
            <h3>Criteria Assessment</h3>
            {criteriaNames.map((name, index) => (
              <div key={index} className="criterion-group">
                <label>Criterion {index + 1}: {name}</label>
                <select
                  value={formData.criteria[`criterion${index + 1}`]}
                  onChange={(e) => updateCriteria(`criterion${index + 1}`, e.target.value)}
                >
                  <option value="0">Select Rating</option>
                  {ratings.map((rating) => (
                    <option key={rating.value} value={rating.value}>
                      {rating.label}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Add comments for this criterion"
                  value={formData.comments[`c${index + 1}_comments`]}
                  onChange={(e) => updateComments(`c${index + 1}_comments`, e.target.value)}
                  rows="2"
                />
              </div>
            ))}

            {/* Action Buttons */}
            <div className="button-group">
              <button 
                onClick={generateReport} 
                disabled={isGenerating}
                className="btn-primary"
              >
                {isGenerating ? 'Generating...' : 'Generate Report'}
              </button>
              <button onClick={clearForm} className="btn-secondary">
                Clear Form
              </button>
            </div>
          </div>

          {/* Report Section */}
          <div className="report-section">
            <h2>Generated SAR Report</h2>
            <div className="report-content">
              {report ? (
                <pre>{report}</pre>
              ) : (
                <div className="empty-report">
                  <p>No report generated yet.</p>
                  <p>Fill in the form and click "Generate Report" to create your NBA SAR.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
