import React from 'react';

const HseLogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M32 4L52 14V32C52 45.25 43.4 57.17 32 60C20.6 57.17 12 45.25 12 32V14L32 4Z" 
      fill="#16A34A"
      stroke="#BBF7D0"
      strokeWidth="2"
    />
    <path 
      d="M24 32H40" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
    <path 
      d="M32 24V40" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
  </svg>
);

export default HseLogoIcon;