import React from 'react';

/**
 * Friendly Byte robot mascot matching the Intellia360 Grade 4 visual identity.
 * Supports multiple moods so every scene feels alive without repeating static art.
 */
export function ByteMascot({ mood = 'happy', size = 64, className = '' }) {
  const eyeStyle = {
    happy: (
      <>
        <circle cx="38" cy="39" r="3.4" fill="#38BDF8" />
        <circle cx="58" cy="39" r="3.4" fill="#38BDF8" />
        <path d="M40 47 Q48 53 56 47" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </>
    ),
    curious: (
      <>
        <circle cx="38" cy="38" r="3.6" fill="#FACC15" />
        <circle cx="58" cy="39" r="2.8" fill="#FACC15" />
        <circle cx="48" cy="48" r="2.6" fill="#FACC15" />
      </>
    ),
    working: (
      <>
        <rect x="34" y="36" width="8" height="3" rx="1.5" fill="#34D399" />
        <rect x="54" y="36" width="8" height="3" rx="1.5" fill="#34D399" />
        <path d="M41 47 H55" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
      </>
    ),
    cheering: (
      <>
        <path d="M34 40 Q38 35 42 40" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M54 40 Q58 35 62 40" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M39 46 Q48 55 57 46" stroke="#34D399" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ),
    oops: (
      <>
        <path d="M35 36 L41 42 M41 36 L35 42" stroke="#FB7185" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M55 36 L61 42 M61 36 L55 42" stroke="#FB7185" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M42 49 Q48 45 54 49" stroke="#FB7185" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-label={`Byte robot feeling ${mood}`}
    >
      {/* Antenna */}
      <line x1="48" y1="18" x2="48" y2="8" stroke="#60A5FA" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="48" cy="7" r="4.5" fill={mood === 'cheering' ? '#34D399' : '#FACC15'} />
      {/* Ear headphones */}
      <rect x="13" y="31" width="8" height="22" rx="4" fill="#FACC15" />
      <rect x="75" y="31" width="8" height="22" rx="4" fill="#FACC15" />
      {/* Head */}
      <rect x="20" y="18" width="56" height="44" rx="14" fill="#3B82F6" stroke="#93C5FD" strokeWidth="2" />
      {/* Visor */}
      <rect x="27" y="26" width="42" height="28" rx="9" fill="#0F172A" />
      {eyeStyle[mood] || eyeStyle.happy}
      {/* Neck & Body */}
      <rect x="42" y="62" width="12" height="5" rx="2" fill="#64748B" />
      <rect x="28" y="66" width="40" height="22" rx="10" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.8" />
      {/* Chest badge */}
      <rect x="39" y="72" width="18" height="10" rx="4" fill="#0F172A" />
      <circle cx="44" cy="77" r="2" fill="#38BDF8" />
      <circle cx="52" cy="77" r="2" fill="#FACC15" />
    </svg>
  );
}

export function PythonLogoSvg({ size = 40, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M23.8 6C15.6 6 16.1 9.5 16.1 9.5L16.1 13.2H24V14.4H12.9C12.9 14.4 7.5 13.8 7.5 22C7.5 30.2 12.2 29.9 12.2 29.9H15V26C15 26 14.8 21.3 19.6 21.3H27.4C27.4 21.3 31.8 21.4 31.8 17.1V10.3C31.8 10.3 32.5 6 23.8 6ZM19.5 8.6C20.3 8.6 21 9.3 21 10.1C21 10.9 20.3 11.6 19.5 11.6C18.7 11.6 18 10.9 18 10.1C18 9.3 18.7 8.6 19.5 8.6Z"
        fill="#38BDF8"
      />
      <path
        d="M24.2 42C32.4 42 31.9 38.5 31.9 38.5L31.9 34.8H24V33.6H35.1C35.1 33.6 40.5 34.2 40.5 26C40.5 17.8 35.8 18.1 35.8 18.1H33V22C33 22 33.2 26.7 28.4 26.7H20.6C20.6 26.7 16.2 26.6 16.2 30.9V37.7C16.2 37.7 15.5 42 24.2 42ZM28.5 39.4C27.7 39.4 27 38.7 27 37.9C27 37.1 27.7 36.4 28.5 36.4C29.3 36.4 30 37.1 30 37.9C30 38.7 29.3 39.4 28.5 39.4Z"
        fill="#FACC15"
      />
    </svg>
  );
}

export function IntroComputerScene({ className = '' }) {
  return (
    <svg viewBox="0 0 380 230" fill="none" className={className} aria-label="Byte standing beside an unready computer">
      {/* Desk surface */}
      <rect x="20" y="182" width="340" height="14" rx="7" fill="#2E1E6B" />
      <rect x="35" y="196" width="310" height="8" rx="4" fill="#1B1045" />

      {/* Computer Monitor */}
      <rect x="165" y="34" width="175" height="116" rx="14" fill="#1E293B" stroke="#7C3AED" strokeWidth="3" />
      <rect x="177" y="46" width="151" height="92" rx="8" fill="#0B1024" />
      {/* Monitor stand */}
      <rect x="242" y="150" width="22" height="22" rx="3" fill="#475569" />
      <rect x="218" y="170" width="70" height="12" rx="6" fill="#64748B" />

      {/* Screen content */}
      <circle cx="252" cy="80" r="18" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
      <text x="252" y="86" textAnchor="middle" fill="#FACC15" fontSize="18" fontWeight="bold">?</text>
      <text x="252" y="114" textAnchor="middle" fill="#C4B5FD" fontSize="11" fontFamily="monospace">
        Python: Not Ready
      </text>
      <rect x="206" y="122" width="92" height="6" rx="3" fill="#312E81" />
      <rect x="206" y="122" width="24" height="6" rx="3" fill="#F59E0B" />

      {/* Keyboard & Mouse on desk */}
      <rect x="180" y="174" width="84" height="9" rx="4" fill="#334155" />
      <ellipse cx="288" cy="178" rx="12" ry="6" fill="#475569" />

      {/* Byte standing on the left */}
      <g className="animate-float-slow">
        <line x1="94" y1="62" x2="94" y2="48" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" />
        <circle cx="94" cy="44" r="6" fill="#FACC15" />
        <rect x="48" y="80" width="10" height="26" rx="5" fill="#FACC15" />
        <rect x="130" y="80" width="10" height="26" rx="5" fill="#FACC15" />
        <rect x="57" y="62" width="74" height="58" rx="16" fill="#3B82F6" stroke="#93C5FD" strokeWidth="2.5" />
        <rect x="66" y="72" width="56" height="36" rx="10" fill="#0F172A" />
        <circle cx="82" cy="88" r="4" fill="#38BDF8" />
        <circle cx="106" cy="88" r="4" fill="#38BDF8" />
        <path d="M84 98 Q94 105 104 98" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Waving arm */}
        <path d="M56 132 Q36 116 32 98" stroke="#60A5FA" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="31" cy="95" r="6" fill="#FACC15" />
        {/* Body */}
        <rect x="66" y="122" width="56" height="44" rx="12" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />
        <rect x="78" y="133" width="32" height="16" rx="5" fill="#0F172A" />
        <circle cx="87" cy="141" r="3" fill="#38BDF8" />
        <circle cx="101" cy="141" r="3" fill="#FACC15" />
        {/* Feet */}
        <rect x="72" y="166" width="16" height="16" rx="6" fill="#1E293B" />
        <rect x="100" y="166" width="16" height="16" rx="6" fill="#1E293B" />
      </g>
    </svg>
  );
}

export function TranslatorScene({ className = '' }) {
  return (
    <svg viewBox="0 0 360 220" fill="none" className={className} aria-label="Python translating human words into computer instructions">
      <rect x="10" y="10" width="340" height="200" rx="18" fill="#120A33" stroke="#4C1D95" strokeWidth="2" />
      {/* Left: Human code */}
      <rect x="26" y="54" width="96" height="106" rx="14" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="2" />
      <text x="74" y="80" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="bold">HUMAN CODE</text>
      <rect x="36" y="94" width="76" height="28" rx="6" fill="#0F172A" />
      <text x="74" y="112" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="monospace">print("Hi!")</text>
      <text x="74" y="142" textAnchor="middle" fill="#C4B5FD" fontSize="10">Easy words!</text>

      {/* Arrow */}
      <path d="M126 107 H144" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
      <polygon points="143,101 153,107 143,113" fill="#FACC15" />

      {/* Center: Python Translator */}
      <rect x="155" y="42" width="70" height="130" rx="16" fill="#312E81" stroke="#FACC15" strokeWidth="2.5" />
      <text x="190" y="68" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="bold">PYTHON</text>
      <circle cx="190" cy="105" r="22" fill="#0F172A" />
      <g transform="translate(172, 87)">
        <circle cx="18" cy="18" r="14" fill="#1E293B" />
        <path d="M12 13 C12 9, 24 9, 24 14 C24 18, 13 18, 13 22 C13 27, 25 27, 25 22" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <text x="190" y="152" textAnchor="middle" fill="#E0E7FF" fontSize="9.5" fontWeight="bold">Translator</text>

      {/* Arrow */}
      <path d="M229 107 H247" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <polygon points="246,101 256,107 246,113" fill="#34D399" />

      {/* Right: Computer */}
      <rect x="258" y="54" width="78" height="106" rx="14" fill="#0F172A" stroke="#34D399" strokeWidth="2" />
      <text x="297" y="80" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold">COMPUTER</text>
      <rect x="268" y="92" width="58" height="44" rx="6" fill="#064E3B" />
      <text x="297" y="112" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="monospace">010110</text>
      <text x="297" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">Hi!</text>
    </svg>
  );
}

export function ExplorerBadgeSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-label="Python Explorer Level 1 Badge">
      <defs>
        <linearGradient id="badgeGrad" x1="20" y1="15" x2="160" y2="165" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C3AED" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
      </defs>
      {/* Outer Glow Ring */}
      <circle cx="90" cy="90" r="82" fill="url(#badgeGrad)" opacity="0.22" />
      <polygon
        points="90,12 114,24 140,22 152,46 168,68 160,94 166,120 144,136 132,160 106,162 90,174 74,162 48,160 36,136 14,120 20,94 12,68 28,46 40,22 66,24"
        fill="url(#badgeGrad)"
        stroke="#FACC15"
        strokeWidth="3.5"
      />
      <circle cx="90" cy="90" r="56" fill="#110A30" stroke="#FACC15" strokeWidth="2.5" />
      {/* Mini Python emblem inside */}
      <g transform="translate(66, 46)">
        <PythonLogoSvg size={48} />
      </g>
      <text x="90" y="112" textAnchor="middle" fill="#FACC15" fontSize="11" fontWeight="800" fontFamily="sans-serif">
        PYTHON EXPLORER
      </text>
      <rect x="56" y="119" width="68" height="18" rx="9" fill="#10B981" />
      <text x="90" y="131" textAnchor="middle" fill="#052E16" fontSize="10" fontWeight="800">
        LEVEL 1
      </text>
    </svg>
  );
}
