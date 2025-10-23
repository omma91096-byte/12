
import React from 'react';

const ProfessionalAlertIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
  >
    <defs>
      <linearGradient id="gradAlert" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#f87171', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
      </linearGradient>
       <filter id="glowAlert">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {/* Warning Triangle */}
    <path
      d="M32 5 L58 51 H6 L32 5 Z"
      stroke="url(#gradAlert)"
      strokeWidth="2.5"
      fill="rgba(239, 68, 68, 0.1)"
      filter="url(#glowAlert)"
    />
    {/* Oil Drop inside */}
    <path
        d="M32 24 C32 24 38 32 38 38 C38 41.3137 35.3137 44 32 44 C28.6863 44 26 41.3137 26 38 C26 32 32 24 32 24 Z"
        fill="#fca5a5"
        stroke="#f87171"
        strokeWidth="1.5"
    />
  </svg>
);

export default ProfessionalAlertIcon;