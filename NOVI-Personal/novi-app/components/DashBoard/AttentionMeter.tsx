import React from 'react';

interface AttentionMeterProps {
  score: number; // Percentage of concentrated students
}

const AttentionMeter: React.FC<AttentionMeterProps> = ({ score }) => {
  // Determine color based on proposal thresholds [cite: 181-183]
  const getStatusColor = () => {
    if (score >= 80) return 'bg-green-500'; // >80% concentrated [cite: 181]
    if (score >= 50) return 'bg-yellow-500'; // 50-79% concentrated [cite: 182]
    return 'bg-red-500'; // <50% concentrated [cite: 183]
  };

  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-100 shadow-sm">
      <div className={`w-4 h-4 rounded-full ${getStatusColor()} animate-pulse`} />
      <span className="text-sm font-semibold text-gray-700">
        Class Engagement: {score}%
      </span>
    </div>
  );
};

export default AttentionMeter;