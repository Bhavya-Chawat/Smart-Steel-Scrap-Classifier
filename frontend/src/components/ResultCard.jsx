/**
 * Result Card Component
 * ---------------------
 * 
 * This component displays the classification results with decision support information.
 * It presents the prediction, confidence, risk level, and recommended actions in a clear
 * industrial dashboard format.
 * 
 * Design philosophy:
 * - Industrial dashboard aesthetic
 * - Clear visual hierarchy
 * - Color-coded risk indicators
 * - Actionable recommendations
 * - Mechanical engineering terminology
 * 
 * Why this layout:
 * - Operators need quick decision support
 * - Color coding enables rapid risk assessment
 * - Structured information reduces cognitive load
 * - Industrial context in explanations
 */

import React from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  AlertCircle, 
  Factory,
  Target,
  TrendingUp,
  Info
} from 'lucide-react';

const ResultCard = ({ result }) => {
  if (!result) return null;

  /**
   * Get risk level styling based on risk assessment
   */
  const getRiskStyling = (riskLevel) => {
    if (riskLevel.includes('LOW')) {
      return {
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        textColor: 'text-green-800',
        icon: CheckCircle,
        iconColor: 'text-green-600'
      };
    } else if (riskLevel.includes('MODERATE')) {
      return {
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        textColor: 'text-yellow-800',
        icon: AlertCircle,
        iconColor: 'text-yellow-600'
      };
    } else {
      return {
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        textColor: 'text-red-800',
        icon: AlertTriangle,
        iconColor: 'text-red-600'
      };
    }
  };

  /**
   * Get confidence level styling
   */
  const getConfidenceStyling = (confidenceLevel) => {
    switch (confidenceLevel) {
      case 'HIGH':
        return 'bg-green-100 text-green-800';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800';
      case 'LOW':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  /**
   * Format class name for display
   */
  const formatClassName = (className) => {
    return className.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const riskStyling = getRiskStyling(result.risk_level);
  const RiskIcon = riskStyling.icon;
  const confidenceStyling = getConfidenceStyling(result.confidence_level);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center space-x-3">
            <Factory className="w-8 h-8 text-blue-600" />
            <span>Classification Results</span>
          </h2>
          
          {/* Predicted Class Badge */}
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-1">Predicted Class</p>
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-semibold">
              {formatClassName(result.predicted_class)}
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Confidence Score */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">Confidence Score</p>
              <p className="text-2xl font-bold text-gray-800">
                {(result.confidence_score * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        {/* Confidence Level */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <Target className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-500">Confidence Level</p>
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${confidenceStyling}`}>
                {result.confidence_level}
              </div>
            </div>
          </div>
        </div>

        {/* Risk Level */}
        <div className={`rounded-lg shadow-sm border p-4 ${riskStyling.bgColor} ${riskStyling.borderColor}`}>
          <div className="flex items-center space-x-3">
            <RiskIcon className={`w-8 h-8 ${riskStyling.iconColor}`} />
            <div>
              <p className="text-sm opacity-75">Risk Assessment</p>
              <p className={`text-lg font-bold ${riskStyling.textColor}`}>
                {result.risk_level}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Action */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center space-x-2">
          <Factory className="w-5 h-5" />
          <span>Recommended Action</span>
        </h3>
        <p className="text-blue-800 text-lg">
          {result.recommended_action}
        </p>
      </div>

      {/* Explanation Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <Info className="w-5 h-5 text-gray-600" />
          <span>Analysis Explanation</span>
        </h3>
        <ul className="space-y-2">
          {result.explanation.map((point, index) => (
            <li key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Safety Notice */}
      {result.confidence_level === 'LOW' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-red-800">⚠️ Safety Notice</p>
              <p className="text-red-700 text-sm mt-1">
                Low confidence prediction detected. Manual verification required before automated processing.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
