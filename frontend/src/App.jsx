/**
 * Main Application Component
 * ---------------------------
 * 
 * This is the root component of the Steel Scrap Classification frontend.
 * It orchestrates the entire application flow and manages state.
 * 
 * Application Flow:
 * 1. Upload steel scrap image
 * 2. Send to backend for classification
 * 3. Display results with decision support
 * 4. Show probability distribution
 * 
 * State Management:
 * - selectedImage: Currently uploaded image
 * - result: Classification result from API
 * - loading: Upload and processing state
 * - error: Error messages for user feedback
 * 
 * Why this structure:
 * - Single source of truth for application state
 * - Clear separation of concerns
 * - Easy error handling and user feedback
 * - Industrial workflow optimization
 */

import React, { useState, useRef } from 'react';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setError('');
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        // Store preview for display
        setSelectedImage(prev => ({
          ...prev,
          preview: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    } else {
      setError('Please select a valid image file');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleInputChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleClassify = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock result for demonstration
      const mockResult = {
        predicted_class: 'carbon_steel',
        confidence_score: 0.87,
        confidence_level: 'HIGH',
        risk_level: 'LOW',
        recommended_action: 'Proceed with standard recycling process - suitable for electric arc furnace',
        explanation: [
          'High carbon content detected (>0.2%)',
          'Surface oxidation indicates moderate exposure',
          'Density consistent with carbon steel grade',
          'No significant alloying elements present'
        ],
        probabilities: {
          'carbon_steel': 0.87,
          'stainless_steel': 0.08,
          'aluminum': 0.03,
          'copper': 0.02
        }
      };
      
      setResult(mockResult);
    } catch (err) {
      setError('Classification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setResult(null);
    setError('');
    setLoading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '24px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              padding: '8px',
              backgroundColor: '#dbeafe',
              borderRadius: '8px'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                <path d="M3 3h18v18H3zM12 8v8m-4-4h8"/>
              </svg>
            </div>
            <div>
              <h1 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#111827',
                margin: '0'
              }}>
                Steel Scrap Classifier
              </h1>
              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                margin: '0'
              }}>
                Industrial Decision Support System
              </p>
            </div>
          </div>
          
          {(selectedImage || result) && !loading && (
            <button
              onClick={handleReset}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                color: '#4b5563',
                backgroundColor: 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '32px 16px'
      }}>
        {/* System Status */}
        <div style={{
          marginBottom: '32px',
          backgroundColor: '#f0fdf4',
          border: '1px solid #bbf7d0',
          borderRadius: '8px',
          padding: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <div>
              <p style={{
                fontSize: '14px',
                fontWeight: '500',
                color: '#15803d',
                margin: '0'
              }}>
                System Operational
              </p>
              <p style={{
                fontSize: '12px',
                color: '#166534',
                margin: '0'
              }}>
                AI-powered classification with decision support
              </p>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        {!result && !loading && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '8px'
              }}>
                Upload Steel Scrap Image
              </h2>
              <p style={{ color: '#4b5563', margin: '0' }}>
                Our AI model will classify the scrap type and provide recommendations
              </p>
            </div>

            {/* Upload Area */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: '2px dashed #d1d5db',
                borderRadius: '8px',
                padding: '40px',
                textAlign: 'center',
                backgroundColor: '#f9fafb',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                style={{ display: 'none' }}
              />
              
              {!selectedImage ? (
                <>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" style={{ marginBottom: '16px' }}>
                    <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6m-4 4v4m0 0l-4-4m4 4l4-4"/>
                  </svg>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Click to upload or drag and drop
                  </h3>
                  <p style={{ color: '#6b7280', margin: '0' }}>
                    Steel scrap images (PNG, JPG, up to 10MB)
                  </p>
                </>
              ) : (
                <div>
                  <img 
                    src={selectedImage.preview} 
                    alt="Preview" 
                    style={{
                      maxWidth: '300px',
                      maxHeight: '200px',
                      borderRadius: '8px',
                      marginBottom: '16px'
                    }}
                  />
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    {selectedImage.name}
                  </h3>
                  <p style={{ color: '#6b7280', margin: '0' }}>
                    {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              )}
            </div>

            {selectedImage && (
              <div style={{ textAlign: 'center', marginTop: '24px' }}>
                <button
                  onClick={handleClassify}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    backgroundColor: '#2563eb',
                    color: 'white',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                  </svg>
                  Classify Image
                </button>
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 0',
            gap: '16px'
          }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" style={{
              animation: 'spin 1s linear infinite'
            }}>
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
            <div style={{ textAlign: 'center' }}>
              <p style={{
                fontSize: '18px',
                fontWeight: '500',
                color: '#374151',
                margin: '0'
              }}>
                Processing Image
              </p>
              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                marginTop: '4px',
                margin: '4px 0 0 0'
              }}>
                Analyzing steel scrap characteristics...
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
              </svg>
              <div>
                <h3 style={{
                  fontWeight: '600',
                  color: '#991b1b',
                  margin: '0 0 4px 0'
                }}>
                  Error
                </h3>
                <p style={{
                  color: '#b91c1c',
                  margin: '0 0 12px 0'
                }}>
                  {error}
                </p>
                <button
                  onClick={handleReset}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#dc2626',
                    color: 'white',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Classification Results */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb',
              padding: '24px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '24px'
              }}>
                <h2 style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#111827',
                  margin: '0'
                }}>
                  Classification Results
                </h2>
                <div style={{
                  padding: '8px 16px',
                  backgroundColor: '#dbeafe',
                  borderRadius: '8px',
                  fontWeight: '600',
                  color: '#1e40af'
                }}>
                  {result.predicted_class.replace('_', ' ').toUpperCase()}
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '24px'
              }}>
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  padding: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4m6 4V7m-6 4v8m0 0l-4-4m-4 4l6-6"/>
                    </svg>
                    <div>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: '0' }}>Confidence Score</p>
                      <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: '0' }}>
                        {(result.confidence_score * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  padding: '16px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <div>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: '0' }}>Confidence Level</p>
                      <div style={{
                        padding: '4px 8px',
                        backgroundColor: result.confidence_level === 'HIGH' ? '#dcfce7' : '#fef3c7',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: '500',
                        color: result.confidence_level === 'HIGH' ? '#166534' : '#92400e',
                        marginTop: '4px'
                      }}>
                        {result.confidence_level}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{
                  backgroundColor: result.risk_level === 'LOW' ? '#f0fdf4' : '#fef2f2',
                  borderRadius: '8px',
                  padding: '16px',
                  border: `1px solid ${result.risk_level === 'LOW' ? '#bbf7d0' : '#fecaca'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={result.risk_level === 'LOW' ? '#16a34a' : '#dc2626'} strokeWidth="2">
                      {result.risk_level === 'LOW' ? 
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/> :
                        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
                      }
                    </svg>
                    <div>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: '0' }}>Risk Assessment</p>
                      <p style={{
                        fontSize: '18px',
                        fontWeight: 'bold',
                        color: result.risk_level === 'LOW' ? '#166534' : '#991b1b',
                        margin: '0'
                      }}>
                        {result.risk_level}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                backgroundColor: '#dbeafe',
                borderRadius: '8px',
                padding: '20px',
                marginBottom: '24px'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#1e40af',
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2">
                    <path d="M3 3h18v18H3zM12 8v8m-4-4h8"/>
                  </svg>
                  Recommended Action
                </h3>
                <p style={{
                  fontSize: '16px',
                  color: '#1e40af',
                  margin: '0',
                  lineHeight: '1.5'
                }}>
                  {result.recommended_action}
                </p>
              </div>

              <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '20px',
                border: '1px solid #e5e7eb'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#111827',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                    <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Analysis Explanation
                </h3>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                  {result.explanation.map((point, index) => (
                    <li key={index} style={{
                      color: '#374151',
                      marginBottom: '8px',
                      lineHeight: '1.5'
                    }}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Probability Chart */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb',
              padding: '24px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '20px'
              }}>
                Probability Distribution
              </h3>
              
              <div style={{ marginBottom: '20px' }}>
                {Object.entries(result.probabilities).map(([key, value]) => (
                  <div key={key} style={{ marginBottom: '12px' }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '4px'
                    }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#374151'
                      }}>
                        {key.replace('_', ' ').toUpperCase()}
                      </span>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#374151'
                      }}>
                        {(value * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div style={{
                      width: '100%',
                      height: '8px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${value * 100}%`,
                        height: '100%',
                        backgroundColor: value >= 0.5 ? '#10b981' : value >= 0.3 ? '#f59e0b' : '#ef4444',
                        borderRadius: '4px',
                        transition: 'width 0.5s ease'
                      }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '24px',
                fontSize: '12px',
                color: '#6b7280'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#10b981',
                    borderRadius: '2px'
                  }} />
                  <span>High (≥50%)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#f59e0b',
                    borderRadius: '2px'
                  }} />
                  <span>Medium (30-50%)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#ef4444',
                    borderRadius: '2px'
                  }} />
                  <span>Low (&lt;30%)</span>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button
                onClick={handleReset}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                <span>Classify Another Image</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        marginTop: '64px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '24px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            color: '#6b7280'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
            <span>Steel Scrap Classification System</span>
          </div>
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            margin: '0'
          }}>
            Decision Support for Industrial Automation
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
