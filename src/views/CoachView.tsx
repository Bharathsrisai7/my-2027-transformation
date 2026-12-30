import React from 'react';
import { Brain, Sparkles, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import type { DayRecord, RecoveryTask } from '../types';

interface CoachViewProps {
  day: DayRecord;
  recoveryTasks: RecoveryTask[];
  onRunCoach: () => void;
  onToggleRecovery: (id: string) => void;
}

export const CoachView: React.FC<CoachViewProps> = ({
  day,
  recoveryTasks,
  onRunCoach,
  onToggleRecovery,
}) => {
  const analysis = day.coachFeedback;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>AI Personal Coach</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Strict, honest, and supportive analysis based on your recorded data for {day.date}
          </p>
        </div>
        <button className="btn-primary" onClick={onRunCoach}>
          <Sparkles size={16} />
          Analyze Today’s Performance
        </button>
      </div>

      {analysis ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="glass-card" style={{ padding: 24, borderColor: 'var(--accent-gold)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--accent-gold)', marginBottom: 10 }}>
              <Brain size={20} />
              <h2 style={{ fontSize: '1.3rem' }}>Coach Assessment</h2>
            </div>
            <p style={{ fontSize: '1rem', lineHeight: 1.6 }}>{analysis.summary}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--status-achieved)', marginBottom: 10 }}>What You Did Well</h3>
              {analysis.didWell.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No completed targets recorded yet.</p>
              ) : (
                <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
                  {analysis.didWell.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}
            </div>

            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--status-missed)', marginBottom: 10 }}>Missed Targets & Exceeded Limits</h3>
              {analysis.missedTargets.length === 0 && analysis.exceededLimits.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>None recorded.</p>
              ) : (
                <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
                  {analysis.missedTargets.map((item, i) => <li key={`m-${i}`}>{item}</li>)}
                  {analysis.exceededLimits.map((item, i) => <li key={`e-${i}`} style={{ color: 'var(--status-missed)' }}>{item}</li>)}
                </ul>
              )}
            </div>

            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-sunset)', marginBottom: 10 }}>Practical Suggestions</h3>
              <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
                {analysis.suggestions.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-gold)', marginBottom: 10 }}>Tomorrow’s Action Plan</h3>
              <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
                {analysis.tomorrowPlan.map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <ArrowUpRight size={14} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: 28, textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>
            Click <strong>Analyze Today’s Performance</strong> to generate your strict, data-backed coaching report.
          </p>
        </div>
      )}

      {/* Accountability & Recovery Tasks */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-coral)', marginBottom: 12 }}>
          <AlertTriangle size={18} />
          <h3 style={{ fontSize: '1.2rem' }}>Strict Accountability & Recovery Tasks</h3>
        </div>
        {recoveryTasks.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>No recovery tasks assigned. Keep honoring your targets.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recoveryTasks.map((r) => (
              <div
                key={r.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: r.completed ? 'var(--status-achieved-bg)' : 'var(--status-missed-bg)',
                  border: '1px solid var(--border-glass)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', textDecoration: r.completed ? 'line-through' : 'none' }}>
                    {r.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {r.date} · {r.reason}: {r.relatedMissionTitle}
                  </div>
                </div>
                <button className="btn-secondary" onClick={() => onToggleRecovery(r.id)}>
                  <CheckCircle2 size={15} />
                  {r.completed ? 'Completed' : 'Mark Done'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
