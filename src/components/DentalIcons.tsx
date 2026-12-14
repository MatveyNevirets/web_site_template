import React from 'react';

export const ClinicLogoMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30.5" fill="#FFFFFF" stroke="#4CC3CA" strokeWidth="1.7" />
    <path
      d="M23.5 22.8C20.5 22.8 18.5 25.4 18.5 29.2C18.5 34.1 20.6 40.2 22.7 45.4C23.6 47.7 25.9 48 27.1 45.7L29.6 40.5C30.5 38.6 33.5 38.6 34.4 40.5L36.9 45.7C38.1 48 40.4 47.7 41.3 45.4C43.4 40.2 45.5 34.1 45.5 29.2C45.5 25.4 43.5 22.8 40.5 22.8C37.8 22.8 35.8 24.4 32 24.4C28.2 24.4 26.2 22.8 23.5 22.8Z"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle orthodontic archwire & brackets motif */}
    <path d="M21 31.5C24.5 33.2 39.5 33.2 43 31.5" stroke="#4CC3CA" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="25.2" y="30" width="3.2" height="3.2" rx="0.8" fill="#F25F9A" />
    <rect x="30.4" y="30.4" width="3.2" height="3.2" rx="0.8" fill="#4CC3CA" />
    <rect x="35.6" y="30" width="3.2" height="3.2" rx="0.8" fill="#F25F9A" />
  </svg>
);

export const IconBraces: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
    <path
      d="M17.5 11.5C13.6 11.5 10.8 14.8 10.8 19.6C10.8 26.3 13.5 35.2 16.2 42.3C17.3 45.1 20 45.4 21.4 42.6L24.5 36.1C25.5 34 28.5 34 29.5 36.1L32.6 42.6C34 45.4 36.7 45.1 37.8 42.3C40.5 35.2 43.2 26.3 43.2 19.6C43.2 14.8 40.4 11.5 36.5 11.5C32.9 11.5 30.6 13.5 27 13.5C23.4 13.5 21.1 11.5 17.5 11.5Z"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12.5 24.5C19 26.4 35 26.4 41.5 24.5" stroke="#4CC3CA" strokeWidth="2" strokeLinecap="round" />
    <rect x="23.5" y="21.8" width="7" height="6.4" rx="1.5" fill="#EBF9FA" stroke="#1E4E68" strokeWidth="1.8" />
    <circle cx="27" cy="25" r="1.2" fill="#F25F9A" />
  </svg>
);

export const IconKidsOrtho: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
    <path
      d="M17.5 11C13.5 11 10.5 14.4 10.5 19.2C10.5 26 13.3 35.2 16 42.3C17.1 45.2 19.9 45.5 21.3 42.6L24.5 35.9C25.5 33.8 28.5 33.8 29.5 35.9L31.4 39.8"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 11C21.2 11 23.5 13.1 27 13.1C30.5 13.1 32.8 11 36.5 11C40.5 11 43.5 14.4 43.5 19.2C43.5 22.3 42.9 25.8 42 29.1"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="38.5" cy="37.5" r="8.5" fill="#FFF0F6" stroke="#1E4E68" strokeWidth="2" />
    <path
      d="M35 37.5C36.4 39.6 40.6 39.6 42 37.5"
      stroke="#F25F9A"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <circle cx="36" cy="34.8" r="1" fill="#1E4E68" />
    <circle cx="41" cy="34.8" r="1" fill="#1E4E68" />
  </svg>
);

export const IconWhitening: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
    <path
      d="M17.5 12.5C13.6 12.5 10.8 15.8 10.8 20.5C10.8 27.1 13.5 35.8 16.1 42.6C17.2 45.4 19.9 45.7 21.3 42.8L24.5 36.2C25.5 34.1 28.5 34.1 29.5 36.2L32.7 42.8C34.1 45.7 36.8 45.4 37.9 42.6C40.1 37 42.2 30.3 42.8 24.6"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 12.5C21.1 12.5 23.4 14.5 27 14.5C30 14.5 32.1 13.1 34.7 12.6"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M41.5 9L43.2 14.3L48.5 16L43.2 17.7L41.5 23L39.8 17.7L34.5 16L39.8 14.3L41.5 9Z"
      fill="#E9F9FA"
      stroke="#4CC3CA"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconRestoration: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
    <path
      d="M17 9C11.8 9 8 13.5 8 19.6C8 27.5 11.3 37.4 14.5 45.3C16.1 49.1 20.6 49.4 22.4 45.5L25.8 38.4C26.7 36.5 29.3 36.5 30.2 38.4L33.6 45.5C35.4 49.4 39.9 49.1 41.5 45.3C44.7 37.4 48 27.5 48 19.6C48 13.5 44.2 9 39 9C34.6 9 32 11.4 28 11.4C24 11.4 21.4 9 17 9Z"
      stroke="#4CC3CA"
      strokeWidth="1.6"
      strokeDasharray="2.5 3.2"
      strokeLinecap="round"
    />
    <path
      d="M19.5 14.5C16.1 14.5 13.6 17.4 13.6 21.4C13.6 26.8 15.8 33.9 18 39.4C18.9 41.7 21.3 41.9 22.4 39.5L25.3 33.4C26.3 31.3 29.7 31.3 30.7 33.4L33.6 39.5C34.7 41.9 37.1 41.7 38 39.4C40.2 33.9 42.4 26.8 42.4 21.4C42.4 17.4 39.9 14.5 36.5 14.5C33.4 14.5 31.4 16.2 28 16.2C24.6 16.2 22.6 14.5 19.5 14.5Z"
      stroke="#1E4E68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
