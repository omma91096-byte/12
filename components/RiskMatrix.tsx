import React from 'react';
import { RiskLevel } from '../types';

interface RiskMatrixProps {
  likelihood: number;
  severity: number;
}

const getRiskLevel = (score: number): RiskLevel => {
  if (score >= 16) return RiskLevel.Extreme;
  if (score >= 11) return RiskLevel.High;
  if (score >= 6) return RiskLevel.Medium;
  return RiskLevel.Low;
};

// This function now returns both background and text color classes for better contrast on the summary badge.
const getRiskBadgeClasses = (level: RiskLevel): string => {
  switch (level) {
    case RiskLevel.Low: return 'bg-green-100 text-green-800 border border-green-300';
    case RiskLevel.Medium: return 'bg-yellow-100 text-yellow-800 border border-yellow-300';
    case RiskLevel.High: return 'bg-orange-100 text-orange-800 border border-orange-300';
    case RiskLevel.Extreme: return 'bg-red-100 text-red-800 border border-red-300';
    default: return 'bg-gray-100 text-gray-800 border border-gray-300';
  }
};

// This function now uses much lighter, near-white pastel backgrounds to address the "dark squares" issue, ensuring readability and accessibility.
const getCellClasses = (level: RiskLevel): string => {
    switch (level) {
      case RiskLevel.Low: return 'bg-green-200 text-green-900';
      case RiskLevel.Medium: return 'bg-yellow-200 text-yellow-900';
      case RiskLevel.High: return 'bg-orange-200 text-orange-900';
      case RiskLevel.Extreme: return 'bg-red-200 text-red-900';
      default: return 'bg-gray-200 text-gray-900';
    }
};


const RiskMatrix: React.FC<RiskMatrixProps> = ({ likelihood, severity }) => {
  const score = likelihood * severity;
  const level = getRiskLevel(score);
  const badgeClasses = getRiskBadgeClasses(level);

  const likelihoodLabels = ["Rare", "Unlikely", "Possible", "Likely", "Almost Certain"];
  const severityLabels = ["Minor", "Moderate", "Serious", "Major", "Catastrophic"];

  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50/50">
        <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold text-gray-700">Risk Rating:</h4>
            <div className={`px-3 py-1 rounded-full text-sm font-bold ${badgeClasses}`}>
               {score} - {level}
            </div>
        </div>
      <div className="flex">
        <div className="flex flex-col-reverse justify-between text-xs font-medium text-gray-500 pt-6 pr-2 text-right transform -rotate-90 origin-bottom-left -translate-x-full h-10 -ml-10">
            {likelihoodLabels.map((label, i) => <span key={i} className="transform translate-y-1/2">{label}</span>)}
        </div>
        <div className="grid grid-cols-5 gap-1 flex-1">
          {Array.from({ length: 25 }).map((_, i) => {
            const l = 5 - Math.floor(i / 5);
            const s = (i % 5) + 1;
            const cellScore = l * s;
            const cellLevel = getRiskLevel(cellScore);
            const cellClasses = getCellClasses(cellLevel);
            const isSelected = l === likelihood && s === severity;

            return (
              <div
                key={i}
                className={`w-full aspect-square flex items-center justify-center text-xs font-bold rounded-sm transition-all duration-200 ${cellClasses} ${isSelected ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-gray-100 scale-110' : ''}`}
              >
                {cellScore}
              </div>
            );
          })}
        </div>
      </div>
       <div className="grid grid-cols-5 gap-1 text-xs font-medium text-gray-500 mt-2 text-center">
        {severityLabels.map((label,i) => <div key={i}>{label}</div>)}
       </div>
    </div>
  );
};

export default RiskMatrix;