import React from 'react';

/**
 * Topic-specific 24x24 vector icons for Intellia360 Grade 4:
 * Installing Python & Using Online IDE.
 * Clean, uniform 1.8px stroke geometry with strategic two-tone accents.
 */

export function WonderIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Lightbulb (Yellow) */}
      <path
        d="M9 17.5h4.5M9.6 20h3.3M11.25 3.5a5.5 5.5 0 0 0-3.7 9.57c.68.61 1.1 1.44 1.2 2.33v.35h5v-.35c.1-.89.52-1.72 1.2-2.33a5.5 5.5 0 0 0-3.7-9.57Z"
        stroke="#FACC15"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Warm purple filament spark */}
      <path
        d="M11.25 7.2v3.3M9.8 8.85h2.9"
        stroke="#C084FC"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Small magnifying glass badge (Warm purple + yellow ring) */}
      <circle
        cx="17.8"
        cy="17.3"
        r="2.8"
        fill="#1E1448"
        stroke="#C084FC"
        strokeWidth="1.7"
      />
      <path
        d="M19.85 19.35 21.5 21"
        stroke="#FACC15"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StoryIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Open book (Cyan & Blue) */}
      <path
        d="M2.75 6.2c0-.9.72-1.6 1.6-1.6H9.6c1.33 0 2.4 1.07 2.4 2.4v12.2c0-.9-.75-1.6-1.7-1.6H4.35a1.6 1.6 0 0 1-1.6-1.6V6.2Z"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.25 6.2c0-.9-.72-1.6-1.6-1.6H14.4c-1.33 0-2.4 1.07-2.4 2.4v12.2c0-.9.75-1.6 1.7-1.6h5.95a1.6 1.6 0 0 0 1.6-1.6V6.2Z"
        stroke="#60A5FA"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mini Python-inspired interlocking brackets / curve on pages */}
      <path
        d="M6.2 9.4h2.5c.45 0 .8.35.8.8v1.1c0 .45-.35.8-.8.8H6.8M15.3 12.1h2.4M15.3 9.4h2.9"
        stroke="#22D3EE"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SimulateIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Computer monitor (Blue) */}
      <rect
        x="2.75"
        y="4"
        width="18.5"
        height="13"
        rx="2.4"
        stroke="#60A5FA"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 20.5h7M12 17v3.5"
        stroke="#60A5FA"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Code brackets (Cyan) */}
      <path
        d="M7.6 8.5 5.7 10.5l1.9 2M16.4 8.5l1.9 2-1.9 2"
        stroke="#22D3EE"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Small play triangle in center (Cyan) */}
      <path
        d="M10.7 8.7 14 10.5l-3.3 1.8V8.7Z"
        fill="#22D3EE"
        stroke="#22D3EE"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PracticeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Puzzle piece outline (Emerald Green) */}
      <path
        d="M6.5 5.5h3.1a1.9 1.9 0 0 1 3.8 0h3.1a1.5 1.5 0 0 1 1.5 1.5v3.1a1.9 1.9 0 0 1 0 3.8V17a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 17v-3.1a1.9 1.9 0 0 0 0-3.8V7a1.5 1.5 0 0 1 1.5-1.5Z"
        stroke="#34D399"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Gamepad D-pad + action button inside (Purple & Green) */}
      <path
        d="M9.6 10.3v3.4M7.9 12h3.4"
        stroke="#C084FC"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="14.2" cy="11.2" r="0.95" fill="#A855F7" />
      <circle cx="14.2" cy="13.5" r="0.95" fill="#34D399" />
    </svg>
  );
}

export function ReflectIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Trophy cup (Yellow & Orange) */}
      <path
        d="M7.5 4.5h9v5.2a4.5 4.5 0 0 1-9 0V4.5Z"
        stroke="#FACC15"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 6.2H5.1a1.4 1.4 0 0 0-1.4 1.4v.9a3 3 0 0 0 3 3h.9M16.5 6.2h2.4a1.4 1.4 0 0 1 1.4 1.4v.9a3 3 0 0 1-3 3h-.9"
        stroke="#FB923C"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M12 14.3v4M8.5 19.5h7"
        stroke="#FACC15"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Small star inside trophy */}
      <path
        d="m12 6.8.65 1.32 1.45.21-1.05 1.02.25 1.45L12 10.1l-1.3.7.25-1.45-1.05-1.02 1.45-.21L12 6.8Z"
        fill="#FB923C"
      />
    </svg>
  );
}

export function InstallCardIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Computer monitor (Blue) */}
      <rect
        x="2.75"
        y="4"
        width="18.5"
        height="13"
        rx="2.3"
        stroke="#60A5FA"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 20.5h7M12 17v3.5"
        stroke="#60A5FA"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Download arrow (Cyan) */}
      <path
        d="M12 7.2v6M9.6 11l2.4 2.4 2.4-2.4"
        stroke="#22D3EE"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OnlineIdeCardIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Browser window (Purple) */}
      <rect
        x="2.75"
        y="4.25"
        width="18.5"
        height="15.5"
        rx="2.5"
        stroke="#C084FC"
        strokeWidth="1.8"
      />
      <path d="M2.75 8.75h18.5" stroke="#C084FC" strokeWidth="1.6" />
      <circle cx="5.75" cy="6.5" r="0.85" fill="#FACC15" />
      <circle cx="8.25" cy="6.5" r="0.85" fill="#22D3EE" />
      {/* Code brackets inside browser (Cyan) */}
      <path
        d="M9.6 12.2 7.6 14.2l2 2M14.4 12.2l2 2-2 2M12.6 11.7l-1.2 5"
        stroke="#22D3EE"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MissionsCardIcon({ className = 'w-6 h-6' }) {
  return <ReflectIcon className={className} />;
}
