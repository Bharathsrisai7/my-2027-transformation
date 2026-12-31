import React from 'react';

interface AnimProps {
  size?: number;
  progress?: number; // 0-100
  active?: boolean;
}

export const WaterGlassIllustration: React.FC<AnimProps> = ({ size = 56, progress = 50 }) => {
  const pct = Math.max(0, Math.min(100, progress));
  const fillHeight = (pct / 100) * 44;
  const yPos = 54 - fillHeight;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <defs>
        <clipPath id="glass-clip">
          <path d="M18 12 L46 12 L42 54 C41.6 56.5 39.5 58 37 58 L27 58 C24.5 58 22.4 56.5 22 54 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#glass-clip)">
        <rect
          x="16"
          y={yPos}
          width="32"
          height={fillHeight + 6}
          fill="url(#water-grad)"
          style={{ transition: 'y 0.6s ease, height 0.6s ease' }}
        />
        <path
          className="anim-wave"
          d={`M12 ${yPos} Q22 ${yPos - 3} 32 ${yPos} T52 ${yPos} L52 62 L12 62 Z`}
          fill="rgba(56, 189, 248, 0.55)"
        />
      </g>
      <defs>
        <linearGradient id="water-grad" x1="32" y1="12" x2="32" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <path
        d="M18 12 L46 12 L42 54 C41.6 56.5 39.5 58 37 58 L27 58 C24.5 58 22.4 56.5 22 54 Z"
        stroke="#7dd3fc"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {pct >= 100 && (
        <>
          <circle className="anim-twinkle" cx="14" cy="18" r="2" fill="#38bdf8" />
          <circle className="anim-twinkle" cx="50" cy="16" r="2.2" fill="#7dd3fc" />
        </>
      )}
    </svg>
  );
};

export const SleepMoonIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      className="anim-float"
      d="M39 14 C30 15 24 23 24 32 C24 42 32 50 42 50 C45 50 48 49 50 48 C46 53 39 56 32 56 C19.8 56 10 46.2 10 34 C10 21.8 19.8 12 32 12 C34.5 12 36.8 12.7 39 14 Z"
      fill="#818cf8"
      stroke="#c7d2fe"
      strokeWidth="1.6"
    />
    <circle className="anim-twinkle" cx="46" cy="18" r="2" fill="#e8c587" />
    <circle className="anim-twinkle" cx="52" cy="28" r="1.5" fill="#c7d2fe" style={{ animationDelay: '0.6s' }} />
    <circle className="anim-twinkle" cx="41" cy="26" r="1.4" fill="#e8c587" style={{ animationDelay: '1.1s' }} />
  </svg>
);

export const FitnessDumbbellIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg className="anim-pulse-soft" width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="22" width="6" height="20" rx="2" fill="#34d399" />
    <rect x="17" y="18" width="6" height="28" rx="2" fill="#10b981" />
    <rect x="23" y="29" width="18" height="6" rx="2" fill="#a7f3d0" />
    <rect x="41" y="18" width="6" height="28" rx="2" fill="#10b981" />
    <rect x="48" y="22" width="6" height="20" rx="2" fill="#34d399" />
  </svg>
);

export const EducationBookIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg className="anim-float" width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M32 18 C25 14 16 14 10 17 L10 48 C16 45 25 45 32 49 C39 45 48 45 54 48 L54 17 C48 14 39 14 32 18 Z" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round" />
    <line x1="32" y1="18" x2="32" y2="49" stroke="#7dd3fc" strokeWidth="2" />
    <line x1="16" y1="25" x2="26" y2="25" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="16" y1="32" x2="26" y2="32" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="38" y1="25" x2="48" y2="25" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="38" y1="32" x2="48" y2="32" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const GoalsTargetIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="22" stroke="#e8c587" strokeWidth="2" opacity="0.45" />
    <circle cx="32" cy="32" r="14" stroke="#ff8e53" strokeWidth="2.2" opacity="0.75" />
    <circle className="anim-pulse-soft" cx="32" cy="32" r="6" fill="#ff6b8b" />
  </svg>
);

export const PromisesShieldIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg className="anim-float" width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M32 10 L50 17 V31 C50 43 42 51 32 55 C22 51 14 43 14 31 V17 L32 10 Z" fill="rgba(255,142,83,0.18)" stroke="#ff8e53" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M24 32 L30 38 L41 26" stroke="#e8c587" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AchievementTrophyIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg className="anim-pulse-soft" width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M20 14 H44 V26 C44 33 38.6 38 32 38 C25.4 38 20 33 20 26 V14 Z" fill="rgba(232,197,135,0.24)" stroke="#e8c587" strokeWidth="2.2" />
    <path d="M20 18 H13 C13 25 16 28 20 28" stroke="#e8c587" strokeWidth="2" strokeLinecap="round" />
    <path d="M44 18 H51 C51 25 48 28 44 28" stroke="#e8c587" strokeWidth="2" strokeLinecap="round" />
    <line x1="32" y1="38" x2="32" y2="48" stroke="#e8c587" strokeWidth="2.4" />
    <rect x="22" y="48" width="20" height="5" rx="2" fill="#e8c587" />
  </svg>
);

export const StreakFlameIllustration: React.FC<AnimProps> = ({ size = 28 }) => (
  <svg className="anim-pulse-soft" width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M16 3 C18 9 23 11 23 18 C23 23 19.8 27 16 27 C12.2 27 9 23 9 18 C9 13 12 10 14 7 C14 10 16 11 16 3 Z"
      fill="url(#flame-grad)"
    />
    <defs>
      <linearGradient id="flame-grad" x1="16" y1="3" x2="16" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fbbf24" />
        <stop offset="1" stopColor="#ff6b8b" />
      </linearGradient>
    </defs>
  </svg>
);

export const MotivationLotusIllustration: React.FC<AnimProps> = ({ size = 56 }) => (
  <svg className="anim-bloom" width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M32 14 C37 22 39 32 32 44 C25 32 27 22 32 14 Z" fill="rgba(244,114,182,0.35)" stroke="#f472b6" strokeWidth="1.8" />
    <path d="M32 44 C22 39 16 30 18 20 C24 24 29 32 32 44 Z" fill="rgba(167,139,250,0.28)" stroke="#c084fc" strokeWidth="1.8" />
    <path d="M32 44 C42 39 48 30 46 20 C40 24 35 32 32 44 Z" fill="rgba(167,139,250,0.28)" stroke="#c084fc" strokeWidth="1.8" />
    <path d="M16 48 Q32 43 48 48" stroke="#e8c587" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
