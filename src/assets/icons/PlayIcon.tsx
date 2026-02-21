import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

const PlayIcon: React.FC<IconProps> = ({ size = 14, color = '#FFFFFF', className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M5 3L19 12L5 21V3Z"
      fill={color}
    />
  </svg>
);

export default PlayIcon;
