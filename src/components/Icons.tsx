import React from 'react';
import { ToolkitItem } from '../data/portfolio';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export function GitHubIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.9c0-1.1-.4-1.9-1-2.4 3.3-.4 6.7-1.6 6.7-7.2a5.6 5.6 0 0 0-1.5-3.9c.2-.5.7-2-.1-3.9 0 0-1.2-.4-4 1.5a13.8 13.8 0 0 0-7.2 0C5.1-.4 3.9 0 3.9 0c-.8 1.9-.3 3.4-.1 3.9a5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.4 6.8 6.7 7.2-.5.4-1 1.2-1 2.4v3.9"
        transform="translate(1 1) scale(.92)"
      />
    </svg>
  );
}

export function LinkedInIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10v7M11 17v-7h3v1c1-2 3.5-1 3.5 1.5V17M7.5 7h.01" />
    </svg>
  );
}

export function ToolkitIcon({ symbol }: { symbol: ToolkitItem['symbol'] }) {
  switch (symbol) {
    case 'python':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 6C16.5 6 17 9.5 17 9.5V14H24.5V15.5H13.5C13.5 15.5 8 15 8 23.5C8 32 12.8 31.5 12.8 31.5H16V27C16 27 15.8 22 21 22H28C28 22 32 22.1 32 18V10.5C32 10.5 32.5 6 24 6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M24 42C31.5 42 31 38.5 31 38.5V34H23.5V32.5H34.5C34.5 32.5 40 33 40 24.5C40 16 35.2 16.5 35.2 16.5H32V21C32 21 32.2 26 27 26H20C20 26 16 25.9 16 30V37.5C16 37.5 15.5 42 24 42Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="10.2" r="1.5" fill="currentColor" />
          <circle cx="27.5" cy="37.8" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'pandas':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="11" y="8" width="5" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="11" y="27" width="5" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="21.5" y="14" width="5" height="20" rx="1.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" />
          <rect x="32" y="8" width="5" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="32" y="27" width="5" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'sql':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="12" rx="15" ry="5.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 12V36C9 39 15.7 41.5 24 41.5C32.3 41.5 39 39 39 36V12" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 20C9 23 15.7 25.5 24 25.5C32.3 25.5 39 23 39 20" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 28C9 31 15.7 33.5 24 33.5C32.3 33.5 39 31 39 28" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="17" cy="17" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="33" cy="18" r="4.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="26" cy="33" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M22.5 17.5L28.5 18M20 22.5L23.5 27.5M31 22L28.5 27.5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="9" y="25" width="7" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="20.5" y="17" width="7" height="23" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
          <rect x="32" y="9" width="7" height="31" rx="2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'matplotlib':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 38H40M10 10V38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 31C17 26 20 18 25 22C30 26 33 14 38 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="22" r="2.5" fill="currentColor" />
          <circle cx="38" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'chartjs':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 30L20 22L27 26L35 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
          <path d="M24 10C18 10 14 13 12 19C15 15 19 15 23 18C25 20 28 23 33 23C39 23 43 20 45 14C42 18 38 18 34 15C32 13 29 10 24 10ZM12 25C6 25 2 28 0 34C3 30 7 30 11 33C13 35 16 38 21 38C27 38 31 35 33 29C30 33 26 33 22 30C20 28 17 25 12 25Z" />
        </svg>
      );
    case 'git':
    default:
      return (
        <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="15" cy="14" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15" cy="34" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="33" cy="24" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15 18V30M18.5 16.5L29.5 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
