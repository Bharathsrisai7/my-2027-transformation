import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DayRecord } from '../types';

interface CalendarViewProps {
  selectedDate: string;
  days: Record<string, DayRecord>;
  onSelectDate: (date: string) => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const CalendarView: React.FC<CalendarViewProps> = ({ selectedDate, days, onSelectDate }) => {
  const [monthIdx, setMonthIdx] = useState<number>(() => {
    const m = parseInt(selectedDate.slice(5, 7), 10) - 1;
    return isNaN(m) ? 0 : m;
  });
  const [viewMode, setViewMode] = useState<'monthly' | 'yearly'>('monthly');

  const daysInMonth = new Date(Date.UTC(2027, monthIdx + 1, 0)).getUTCDate();
  const firstDow = new Date(Date.UTC(2027, monthIdx, 1)).getUTCDay();

  const getScoreColor = (score: number | null | undefined, isGrace?: boolean) => {
    if (isGrace) return 'rgba(232, 197, 135, 0.25)';
    if (score === null || score === undefined) return 'rgba(255, 255, 255, 0.04)';
    if (score >= 80) return 'rgba(52, 211, 153, 0.28)';
    if (score >= 50) return 'rgba(251, 191, 36, 0.28)';
    return 'rgba(251, 113, 133, 0.28)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>2027 Transformation Calendar</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            All 365 days · Click any date to open its mission tracker
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={viewMode === 'monthly' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setViewMode('monthly')}
          >
            Monthly Grid
          </button>
          <button
            className={viewMode === 'yearly' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setViewMode('yearly')}
          >
            365-Day Heatmap
          </button>
        </div>
      </div>

      {viewMode === 'monthly' ? (
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <button
              className="btn-secondary"
              onClick={() => setMonthIdx((m) => (m > 0 ? m - 1 : 11))}
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <h2 style={{ fontSize: '1.5rem' }}>{MONTHS[monthIdx]} 2027</h2>
            <button
              className="btn-secondary"
              onClick={() => setMonthIdx((m) => (m < 11 ? m + 1 : 0))}
            >
              Next <ChevronRight size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 8 }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {d}
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
            {Array.from({ length: firstDow }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const dayNum = i + 1;
              const dateStr = `2027-${String(monthIdx + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
              const rec = days[dateStr];
              const isSelected = dateStr === selectedDate;
              return (
                <button
                  key={dateStr}
                  onClick={() => onSelectDate(dateStr)}
                  style={{
                    padding: '12px 8px',
                    borderRadius: 12,
                    border: isSelected ? '2px solid var(--accent-gold)' : '1px solid var(--border-glass)',
                    background: getScoreColor(rec?.score, rec?.isGraceDay),
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    minHeight: 64,
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{dayNum}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    {rec?.isGraceDay ? 'Grace' : rec?.score !== null && rec?.score !== undefined ? `${rec.score}%` : '—'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: 16 }}>2027 Yearly Performance Heatmap</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
            {MONTHS.map((name, mIdx) => {
              const count = new Date(Date.UTC(2027, mIdx + 1, 0)).getUTCDate();
              return (
                <div key={name} style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: 8, color: 'var(--accent-gold)' }}>{name}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
                    {Array.from({ length: count }, (_, dIdx) => {
                      const dateStr = `2027-${String(mIdx + 1).padStart(2, '0')}-${String(dIdx + 1).padStart(2, '0')}`;
                      const rec = days[dateStr];
                      return (
                        <button
                          key={dateStr}
                          title={`${dateStr}: ${rec?.score !== null && rec?.score !== undefined ? `${rec.score}%` : 'Not recorded'}`}
                          onClick={() => onSelectDate(dateStr)}
                          style={{
                            width: '100%',
                            aspectRatio: '1',
                            borderRadius: 4,
                            border: dateStr === selectedDate ? '1px solid var(--accent-gold)' : 'none',
                            background: getScoreColor(rec?.score, rec?.isGraceDay),
                            cursor: 'pointer',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
