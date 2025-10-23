
import React from 'react';

const ProfessionalObservationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
  >
    <defs>
      <linearGradient id="gradObs" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#4ade80', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="glowObs">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {/* Magnifying glass */}
    <g transform="rotate(45 32 32)">
      <circle cx="26" cy="26" r="16" stroke="url(#gradObs)" strokeWidth="2.5" fill="rgba(22, 163, 74, 0.1)" />
      <line x1="38" y1="38" x2="48" y2="48" stroke="url(#gradObs)" strokeWidth="3" strokeLinecap="round" />
    </g>
    {/* Oil Derrick inside the glass */}
    <g stroke="#86efac" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#glowObs)">
        <path d="M32 40 L27 24 H37 L32 40 Z" />
        <path d="M27 24 L24 18" />
        <path d="M37 24 L40 18" />
        <path d="M24 18 H 40" />
    </g>
  </svg>
);

export default ProfessionalObservationIcon;