import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const CrownIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M2 20H22V17L19 8L15 13L12 4L9 13L5 8L2 17V20Z"
      fill="url(#crown_grad)"
      stroke="url(#crown_grad)"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="crown_grad" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

export default CrownIcon;
