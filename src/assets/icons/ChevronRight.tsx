import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

const ChevronRight: React.FC<IconProps> = ({ size = 20, color = '#8E8E93', className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M9 6L15 12L9 18"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ChevronRight;
