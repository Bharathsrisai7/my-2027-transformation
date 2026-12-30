import React from 'react';

interface ProgressRingProps {
  value: number | null; // 0-100 or null
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  size = 132,
  strokeWidth = 10,
  label = 'Score',
  sublabel,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = value === null ? 0 : Math.max(0, Math.min(100, value));
  const offset = circumference - (pct / 100) * circumference;

  const ringColor =
    value === null
      ? 'var(--status-unrecorded)'
      : pct >= 80
      ? 'var(--status-achieved)'
      : pct >= 50
      ? 'var(--status-partial)'
      : 'var(--status-missed)';

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={ringColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.3s ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: size * 0.22, fontWeight: 700, lineHeight: 1.1 }}>
          {value === null ? '—' : `${pct}%`}
        </span>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{label}</span>
        {sublabel && <span style={{ fontSize: '0.68rem', color: 'var(--accent-gold)' }}>{sublabel}</span>}
      </div>
    </div>
  );
};
