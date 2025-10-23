
import React from 'react';

const ProfessionalLogIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
  >
    <defs>
      <linearGradient id="gradLog" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#4ade80', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 1 }} />
      </linearGradient>
       <filter id="glowLog">
        <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {/* Clipboard */}
    <path
      d="M20,12 H44 C45.105,12 46,12.895 46,14 V52 C46,51.105 45.105,52 44,52 H20 C18.895,52 18,51.105 18,50 V14 C18,12.895 18.895,12 20,12 Z"
      stroke="url(#gradLog)"
      strokeWidth="2"
      fill="rgba(22, 163, 74, 0.1)"
    />
    <path
      d="M28,12 V18 H36 V12 C36,9.791 34.209,8 32,8 C29.791,8 28,9.791 28,12 Z"
      stroke="url(#gradLog)"
      strokeWidth="2"
      fill="rgba(22, 163, 74, 0.2)"
    />
    {/* Gear Icon for Action */}
    <g transform="translate(32, 35) scale(0.6)" stroke="#86efac" strokeWidth="2.5" filter="url(#glowLog)">
      <circle cx="0" cy="0" r="8" />
      <path d="M0 -11 L0 -9 M0 9 L0 11 M-9.5 -4.75 L-8.2 -4.1 M8.2 4.1 L9.5 4.75 M-9.5 4.75 L-8.2 4.1 M8.2 -4.1 L9.5 -4.75 M-4.75 -9.5 L-4.1 -8.2 M4.1 8.2 L4.75 9.5 M-4.75 9.5 L-4.1 8.2 M4.1 -8.2 L4.75 -9.5" strokeLinecap="round"/>
      <circle cx="0" cy="0" r="3" fill="#4ade80"/>
    </g>
  </svg>
);

export default ProfessionalLogIcon;