
import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const SensorIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M5 12.55a8 8 0 0 1 14.9 0" />
    <path d="M2 17h20" />
    <path d="M12 17v5" />
    <path d="M12 2v2.05" />
    <path d="m4.2 4.2 1.45 1.45" />
    <path d="m18.35 5.65 1.45-1.45" />
  </svg>
);

export const CameraIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

export const PlayIcon: React.FC = () => (
  <svg {...iconProps}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export const StopIcon: React.FC = () => (
  <svg {...iconProps}>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
  </svg>
);

export const SignalIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="M2 20h.01" />
        <path d="M7 20v-4" />
        <path d="M12 20v-8" />
        <path d="M17 20V8" />
        <path d="M22 20V4" />
    </svg>
);
