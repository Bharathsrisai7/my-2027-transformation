import React from 'react';
import { Clock, ShieldAlert, Check, RotateCcw } from 'lucide-react';
import type { DayRecord, Mission } from '../types';

interface MissionsViewProps {
  day: DayRecord;
  onUpdateMission: (missionId: string, actualValue: number | null, notes: string) => void;
  onToggleGraceDay: (isGrace: boolean, reason?: string) => void;
  onRegenerateMissions: () => void;
}

export const MissionsView: React.FC<MissionsViewProps> = ({
  day,
  onUpdateMission,
  onToggleGraceDay,
  onRegenerateMissions,
}) => {
  const getDeltaText = (m: Mission) => {
    if (m.actualValue === null) return 'Not recorded yet';
    if (m.isCheckbox) return m.actualValue >= 1 ? 'Completed' : 'Missed';
    if (m.isMaxLimit) {
      if (m.actualValue <= m.targetValue) {
        const left = Number((m.targetValue - m.actualValue).toFixed(1));
        return `${left} ${m.unit.replace(' max', '')} under limit`;
      }
      const over = Number((m.actualValue - m.targetValue).toFixed(1));
      return `${over} ${m.unit.replace(' max', '')} exceeded`;
    }
    if (m.actualValue >= m.targetValue) return 'Target achieved';
    const short = Number((m.targetValue - m.actualValue).toFixed(1));
    return `${short} ${m.unit} short`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Daily Mission Tracker</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {day.date} · Auto-saved · Daily Score: <strong>{day.score === null ? '—' : `${day.score}/100`}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            className="btn-secondary"
            onClick={() => {
              if (day.isGraceDay) {
                onToggleGraceDay(false);
              } else {
                const reason = window.prompt('Reason for Grace Day (illness, emergency, recovery):', 'Rest & recovery');
                if (reason !== null) onToggleGraceDay(true, reason);
              }
            }}
          >
            <ShieldAlert size={16} />
            {day.isGraceDay ? 'Disable Grace Day' : 'Mark Grace Day'}
          </button>
          <button className="btn-secondary" onClick={onRegenerateMissions}>
            <RotateCcw size={16} />
            Refresh Targets
          </button>
        </div>
      </div>

      {day.isGraceDay && (
        <div
          className="glass-card"
          style={{
            padding: '14px 18px',
            borderColor: 'var(--accent-gold)',
            background: 'rgba(232, 197, 135, 0.1)',
          }}
        >
          <strong>Grace Day Active:</strong> {day.graceReason || 'Rest and recovery'}. No harsh penalties will be applied today.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 18 }}>
        {day.missions.map((m) => {
          const barColor =
            m.status === 'Achieved'
              ? 'var(--status-achieved)'
              : m.status === 'Partial'
              ? 'var(--status-partial)'
              : m.status === 'Missed' || m.status === 'Exceeded'
              ? 'var(--status-missed)'
              : 'var(--status-unrecorded)';

          return (
            <div key={m.id} className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent-gold)' }}>
                    {m.category} · {m.priority} Priority
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginTop: 2 }}>{m.title}</h3>
                </div>
                <span
                  className={`badge ${
                    m.status === 'Achieved'
                      ? 'badge-achieved'
                      : m.status === 'Partial'
                      ? 'badge-partial'
                      : m.status === 'Missed' || m.status === 'Exceeded'
                      ? 'badge-missed'
                      : 'badge-unrecorded'
                  }`}
                >
                  {m.status}
                </span>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{m.instructions}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>Target: <strong>{m.targetValue} {m.unit}</strong></span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={13} /> {m.suggestedTime}
                </span>
              </div>

              {/* Progress bar */}
              <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${m.status === 'Not Recorded' ? 0 : m.completionPct}%`,
                    height: '100%',
                    background: barColor,
                    transition: 'width 0.35s ease',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: barColor, fontWeight: 600 }}>
                <span>{getDeltaText(m)}</span>
                <span>{m.status === 'Not Recorded' ? '—' : `${m.completionPct}%`}</span>
              </div>

              {/* Actual Input */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                {m.isCheckbox ? (
                  <button
                    className={m.actualValue === 1 ? 'btn-primary' : 'btn-secondary'}
                    style={{ width: '100%' }}
                    onClick={() => onUpdateMission(m.id, m.actualValue === 1 ? 0 : 1, m.notes)}
                  >
                    <Check size={16} />
                    {m.actualValue === 1 ? 'Completed' : 'Mark Completed'}
                  </button>
                ) : (
                  <div style={{ flex: 1, display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                        Actual ({m.unit})
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        className="input-field"
                        placeholder={`Enter ${m.unit}`}
                        value={m.actualValue ?? ''}
                        onChange={(e) => {
                          const val = e.target.value === '' ? null : Number(e.target.value);
                          onUpdateMission(m.id, val, m.notes);
                        }}
                      />
                    </div>
                    <button
                      className={m.status === 'Achieved' ? 'btn-primary' : 'btn-secondary'}
                      style={{ height: 42, whiteSpace: 'nowrap' }}
                      onClick={() =>
                        onUpdateMission(m.id, m.status === 'Achieved' ? null : m.targetValue, m.notes)
                      }
                    >
                      <Check size={15} />
                      {m.status === 'Achieved' ? 'Undo' : 'Complete'}
                    </button>
                  </div>
                )}
              </div>

              <input
                type="text"
                className="input-field"
                placeholder="Personal notes (optional)..."
                value={m.notes}
                onChange={(e) => onUpdateMission(m.id, m.actualValue, e.target.value)}
                style={{ fontSize: '0.82rem', padding: '8px 12px' }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
