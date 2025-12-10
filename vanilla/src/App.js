import React, { useState, useEffect } from 'react';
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
  const [isSaving, setIsSaving] = useState(false);
  const [savedReports, setSavedReports] = useState([]);
  const [apiStatus, setApiStatus] = useState('checking'); // 'checking', 'connected', 'disconnected'
  
  // API base URL
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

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

  // Check API connection on component mount
  useEffect(() => {
    checkApiConnection();
    loadSavedReports();
  }, []);

  const checkApiConnection = async () => {
    try {
      const response = await fetch(`${API_BASE_URL.replace('/api', '')}/api/health`);
      if (response.ok) {
        setApiStatus('connected');
      } else {
        setApiStatus('disconnected');
      }
    } catch (error) {
      setApiStatus('disconnected');
      console.log('Backend not connected. Reports will be generated locally.');
    }
  };

  const loadSavedReports = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/reports`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSavedReports(data.data || []);
        }
      }
    } catch (error) {
      console.log('Could not load saved reports:', error);
    }
  };

  const generateReport = async () => {
    if (!formData.institutionName.trim() || !formData.programName.trim() || !formData.academicYear.trim()) {
      alert('Please fill in all required fields (Institution Name, Program Name, Academic Year)');
      return;
    }

    setIsGenerating(true);
    
    // Format criteria data to match backend schema
    const criteriaData = {
      criterion1: {
        rating: formData.criteria.criterion1,
        comments: formData.comments.c1_comments
      },
      criterion2: {
        rating: formData.criteria.criterion2,
        comments: formData.comments.c2_comments
      },
      criterion3: {
        rating: formData.criteria.criterion3,
        comments: formData.comments.c3_comments
      },
      criterion4: {
        rating: formData.criteria.criterion4,
        comments: formData.comments.c4_comments
      },
      criterion5: {
        rating: formData.criteria.criterion5,
        comments: formData.comments.c5_comments
      },
      criterion6: {
        rating: formData.criteria.criterion6,
        comments: formData.comments.c6_comments
      }
    };

    // Generate report content
    const totalScore = Object.values(formData.criteria).reduce((sum, score) => sum + score, 0);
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

TOTAL SCORE: ${totalScore}/18

Generated on: ${new Date().toLocaleDateString()}
    `;

    setReport(reportContent);

    // Try to save to backend
    if (apiStatus === 'connected') {
      try {
        setIsSaving(true);
        const reportData = {
          institutionName: formData.institutionName,
          programName: formData.programName,
          academicYear: formData.academicYear,
          hodName: formData.hodName,
          institutionVision: formData.institutionVision,
          institutionMission: formData.institutionMission,
          criteria: criteriaData,
          reportContent: reportContent
        };

        const response = await fetch(`${API_BASE_URL}/reports`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(reportData)
        });

        if (response.ok) {
          const savedReport = await response.json();
          console.log('Report saved successfully:', savedReport);
          await loadSavedReports();
          alert('Report generated and saved successfully!');
        } else {
          throw new Error('Failed to save report');
        }
      } catch (error) {
        console.error('Error saving report:', error);
        alert('Report generated locally, but could not save to database. Check backend connection.');
      } finally {
        setIsSaving(false);
      }
    }
    
    setIsGenerating(false);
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

            {/* API Status */}
            <div className="api-status" style={{ 
              marginBottom: '15px', 
              padding: '10px', 
              borderRadius: '8px',
              backgroundColor: apiStatus === 'connected' ? '#d4edda' : apiStatus === 'disconnected' ? '#f8d7da' : '#fff3cd',
              color: apiStatus === 'connected' ? '#155724' : apiStatus === 'disconnected' ? '#721c24' : '#856404',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              {apiStatus === 'connected' && '✅ Backend Connected'}
              {apiStatus === 'disconnected' && '⚠️ Backend Disconnected - Reports will be generated locally'}
              {apiStatus === 'checking' && '🔄 Checking backend connection...'}
            </div>

            {/* Action Buttons */}
            <div className="button-group">
              <button 
                onClick={generateReport} 
                disabled={isGenerating || isSaving}
                className="btn-primary"
              >
                {isGenerating ? 'Generating...' : isSaving ? 'Saving...' : 'Generate & Save Report'}
              </button>
              <button onClick={clearForm} className="btn-secondary">
                Clear Form
              </button>
            </div>
          </div>

          {/* Report Section */}
          <div className="report-section">
            <h2>Generated SAR Report</h2>
            {savedReports.length > 0 && (
              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#e7f3ff', borderRadius: '8px' }}>
                <strong>Saved Reports ({savedReports.length}):</strong>
                <select 
                  onChange={(e) => {
                    const selectedReport = savedReports.find(r => r._id === e.target.value);
                    if (selectedReport) {
                      setReport(selectedReport.reportContent);
                      // Load form data from saved report
                      setFormData({
                        institutionName: selectedReport.institutionName || '',
                        programName: selectedReport.programName || '',
                        academicYear: selectedReport.academicYear || '',
                        hodName: selectedReport.hodName || '',
                        institutionVision: selectedReport.institutionVision || '',
                        institutionMission: selectedReport.institutionMission || '',
                        criteria: {
                          criterion1: selectedReport.criteria?.criterion1?.rating || 0,
                          criterion2: selectedReport.criteria?.criterion2?.rating || 0,
                          criterion3: selectedReport.criteria?.criterion3?.rating || 0,
                          criterion4: selectedReport.criteria?.criterion4?.rating || 0,
                          criterion5: selectedReport.criteria?.criterion5?.rating || 0,
                          criterion6: selectedReport.criteria?.criterion6?.rating || 0
                        },
                        comments: {
                          c1_comments: selectedReport.criteria?.criterion1?.comments || '',
                          c2_comments: selectedReport.criteria?.criterion2?.comments || '',
                          c3_comments: selectedReport.criteria?.criterion3?.comments || '',
                          c4_comments: selectedReport.criteria?.criterion4?.comments || '',
                          c5_comments: selectedReport.criteria?.criterion5?.comments || '',
                          c6_comments: selectedReport.criteria?.criterion6?.comments || ''
                        }
                      });
                    }
                  }}
                  style={{ width: '100%', marginTop: '5px', padding: '8px', borderRadius: '4px' }}
                >
                  <option value="">Select a saved report...</option>
                  {savedReports.map((r) => (
                    <option key={r._id} value={r._id}>
                      {r.institutionName} - {r.programName} ({new Date(r.createdAt).toLocaleDateString()})
                    </option>
                  ))}
                </select>
              </div>
            )}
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
