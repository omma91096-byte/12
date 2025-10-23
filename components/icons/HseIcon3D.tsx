import React from 'react';

const HseIcon3D: React.FC = () => {
  return (
    <div className="w-28 h-28 flex items-center justify-center">
      <svg viewBox="0 0 60 68" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Outer path for the border/layer effect */}
        <path d="M30 0L58.9904 17V51L30 68L1.00962 51V17L30 0Z" fill="#16A34A" />
        {/* Inner, darker hexagon */}
        <path d="M30 4L55.5885 18.5V49.5L30 64L4.41154 49.5V18.5L30 4Z" fill="#14532D" />
      </svg>
    </div>
  );
};

export default HseIcon3D;