/**
 * Probability Chart Component
 * ---------------------------
 * 
 * This component displays the probability distribution for all steel scrap classes
 * using a horizontal bar chart. It provides visual insight into model confidence
 * across all categories.
 * 
 * Why visual probabilities:
 * - Operators can see model uncertainty
 * - Helps understand competing predictions
 * - Visual confirmation of decision logic
 * - Industrial dashboard aesthetic
 * 
 * Design considerations:
 * - Color-coded by probability level
 * - Clear percentage labels
 * - Responsive design for tablets
 * - Industrial color scheme
 */

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ProbabilityChart = ({ probabilities }) => {
  if (!probabilities) return null;

  /**
   * Format data for Recharts
   */
  const chartData = Object.entries(probabilities).map(([key, value]) => ({
    name: key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    probability: value,
    percentage: (value * 100).toFixed(1)
  }));

  /**
   * Get bar color based on probability level
   * High: Green, Medium: Yellow, Low: Red
   */
  const getBarColor = (probability) => {
    if (probability >= 0.5) return '#10b981'; // green-500
    if (probability >= 0.3) return '#f59e0b'; // yellow-500
    return '#ef4444'; // red-500
  };

  /**
   * Custom tooltip for better UX
   */
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800">{data.name}</p>
          <p className="text-sm text-gray-600">
            Probability: {data.percentage}%
          </p>
        </div>
      );
    }
    return null;
  };

  /**
   * Custom label for bars
   */
  const renderCustomizedLabel = (props) => {
    const { x, y, width, value } = props;
    const percentage = (value * 100).toFixed(1);
    
    return (
      <text 
        x={x + width + 5} 
        y={y + 15} 
        fill="#374151" 
        fontSize="14"
        fontWeight="500"
      >
        {percentage}%
      </text>
    );
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">
        Probability Distribution
      </h3>
      
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="horizontal"
            margin={{ top: 20, right: 60, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              type="number" 
              domain={[0, 1]} 
              ticks={[0, 0.25, 0.5, 0.75, 1.0]}
              tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
              stroke="#6b7280"
              fontSize="12"
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              stroke="#6b7280"
              fontSize="14"
              width={120}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="probability" 
              radius={[0, 4, 4, 0]}
              label={renderCustomizedLabel}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.probability)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-gray-600">High (&ge;50%)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span className="text-gray-600">Medium (30-50%)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-gray-600">Low (&lt;30%)</span>
        </div>
      </div>

      {/* Interpretation Guide */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-700 mb-2">Interpretation Guide</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• <span className="font-medium">High probability</span>: Model is confident in this classification</li>
          <li>• <span className="font-medium">Multiple high probabilities</span>: Model uncertainty detected</li>
          <li>• <span className="font-medium">All low probabilities</span>: Manual inspection recommended</li>
        </ul>
      </div>
    </div>
  );
};

export default ProbabilityChart;
