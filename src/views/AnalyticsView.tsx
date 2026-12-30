import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import type { DayRecord } from '../types';

interface AnalyticsViewProps {
  days: Record<string, DayRecord>;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ days }) => {
  const [period, setPeriod] = useState<'weekly' | 'monthly' | 'yearly'>('weekly');

  const recordedDays = Object.values(days).filter((d) => d.score !== null);
  const avgScore =
    recordedDays.length === 0
      ? 0
      : Math.round(recordedDays.reduce((s, d) => s + (d.score ?? 0), 0) / recordedDays.length);

  const avgMetric = (idPart: string) => {
    const vals = recordedDays
      .map((d) => d.missions.find((m) => m.id.includes(idPart))?.actualValue)
      .filter((v): v is number => v !== null && v !== undefined);
    if (vals.length === 0) return '—';
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
  };

  const totalHours = (idPart: string) => {
    const vals = recordedDays
      .map((d) => d.missions.find((m) => m.id.includes(idPart))?.actualValue)
      .filter((v): v is number => v !== null && v !== undefined);
    const totalMin = vals.reduce((a, b) => a + b, 0);
    return (totalMin / 60).toFixed(1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Reviews & Analytics</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Real performance metrics calculated from your {recordedDays.length} recorded day(s) in 2027
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {(['weekly', 'monthly', 'yearly'] as const).map((p) => (
            <button
              key={p}
              className={period === p ? 'btn-primary' : 'btn-secondary'}
              style={{ textTransform: 'capitalize' }}
              onClick={() => setPeriod(p)}
            >
              {p} Review
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Average Daily Score</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{avgScore}%</div>
        </div>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Avg Sleep</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{avgMetric('sleep')} hrs</div>
        </div>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Avg Screen Time</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-coral)' }}>{avgMetric('screen')} hrs</div>
        </div>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Total Cyber + Coding</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-purple)' }}>
            {(Number(totalHours('cyber')) + Number(totalHours('coding'))).toFixed(1)} hrs
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-gold)', marginBottom: 14 }}>
          <BarChart3 size={18} />
          <h3 style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>{period} Transformation Summary</h3>
        </div>
        {recordedDays.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            No recorded days yet. Log your actuals in Today’s Missions to unlock your {period} charts and insights.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recordedDays.slice(-10).map((d) => (
              <div key={d.date} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 95, fontSize: '0.82rem', color: 'var(--text-muted)' }}>{d.date}</span>
                <div style={{ flex: 1, height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${d.score ?? 0}%`,
                      height: '100%',
                      background:
                        (d.score ?? 0) >= 80
                          ? 'var(--status-achieved)'
                          : (d.score ?? 0) >= 50
                          ? 'var(--status-partial)'
                          : 'var(--status-missed)',
                    }}
                  />
                </div>
                <span style={{ width: 42, fontSize: '0.82rem', fontWeight: 600, textAlign: 'right' }}>{d.score}%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
