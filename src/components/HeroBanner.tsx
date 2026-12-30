import React from 'react';
import { Sparkles, Calendar as CalendarIcon, Flame } from 'lucide-react';
import { get2027DayInfo, getQuoteForDate } from '../engine';

interface HeroBannerProps {
  selectedDate: string;
  score: number | null;
  streak: number;
  onGoToMissions: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  selectedDate,
  score,
  streak,
  onGoToMissions,
}) => {
  const { dayNumber, daysRemaining } = get2027DayInfo(selectedDate);
  const quote = getQuoteForDate(selectedDate);

  const formattedDate = new Date(`${selectedDate}T00:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div
      className="glass-card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '32px 32px',
        background:
          'linear-gradient(125deg, rgba(255, 107, 139, 0.24) 0%, rgba(255, 142, 83, 0.2) 34%, rgba(67, 36, 118, 0.45) 70%, rgba(11, 14, 29, 0.85) 100%)',
        border: '1px solid rgba(232, 197, 135, 0.28)',
      }}
    >
      {/* Subtle decorative sunset orb & stars */}
      <div
        style={{
          position: 'absolute',
          right: '-40px',
          top: '-50px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,142,83,0.45) 0%, rgba(255,107,139,0.18) 45%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                borderRadius: 999,
                background: 'rgba(232, 197, 135, 0.16)',
                border: '1px solid rgba(232, 197, 135, 0.35)',
                color: 'var(--accent-gold)',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              <CalendarIcon size={13} />
              Day {dayNumber} of 365 · {daysRemaining} days remaining
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                borderRadius: 999,
                background: 'rgba(255, 142, 83, 0.16)',
                color: 'var(--accent-sunset)',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              <Flame size={13} />
              {streak} Day Streak
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              marginBottom: 8,
              background: 'linear-gradient(90deg, #fff8eb 0%, #e8c587 60%, #ffb4a2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            My 2027 — The Year of Transformation
          </h1>

          <p style={{ fontSize: '0.95rem', color: 'var(--accent-gold)', fontWeight: 500, marginBottom: 14 }}>
            “Discipline over excuses. Consistency over motivation. Progress over perfection.”
          </p>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 18 }}>
            {formattedDate} · <span style={{ fontStyle: 'italic' }}>“{quote}”</span>
          </p>

          <button className="btn-primary" onClick={onGoToMissions}>
            <Sparkles size={16} />
            Open Today’s Missions
          </button>
        </div>

        <div
          style={{
            padding: '18px 24px',
            borderRadius: 18,
            background: 'rgba(11, 14, 29, 0.45)',
            border: '1px solid rgba(232, 197, 135, 0.22)',
            textAlign: 'center',
            minWidth: 160,
          }}
        >
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
            Today’s Performance
          </div>
          <div style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--accent-gold)', margin: '4px 0' }}>
            {score === null ? '—' : `${score}`}
            <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>/100</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {score === null ? 'Awaiting your first log' : score >= 80 ? 'Strong execution' : score >= 50 ? 'Room to tighten' : 'Needs recovery'}
          </div>
        </div>
      </div>
    </div>
  );
};
