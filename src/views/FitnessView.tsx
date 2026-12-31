import React, { useEffect, useState } from 'react';
import { Play, Pause, Check, RotateCcw } from 'lucide-react';
import type { ActiveTimers, DayRecord, QuickCounters, UserSettings } from '../types';
import { DEFAULT_QUICK_COUNTERS, formatDurationMinutes } from '../engine';
import { FitnessDumbbellIllustration } from '../components/CategoryAnimations';
import { ProgressRing } from '../components/ProgressRing';

interface FitnessViewProps {
  day: DayRecord;
  days: Record<string, DayRecord>;
  settings: UserSettings;
  activeTimers: ActiveTimers;
  onQuickAddCounter: (key: keyof QuickCounters, delta: number) => void;
  onWorkoutTimer: (action: 'start' | 'pause' | 'complete') => void;
}

export const FitnessView: React.FC<FitnessViewProps> = ({
  day,
  days,
  settings,
  activeTimers,
  onQuickAddCounter,
  onWorkoutTimer,
}) => {
  const [nowTick, setNowTick] = useState(Date.now());
  const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };

  useEffect(() => {
    if (!activeTimers.workoutStartIso) return;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [activeTimers.workoutStartIso]);

  const runningMs = activeTimers.workoutStartIso
    ? Math.max(0, nowTick - new Date(activeTimers.workoutStartIso).getTime())
    : 0;
  const totalTimerMs = (activeTimers.workoutPausedMs ?? 0) + runningMs;
  const timerSecs = Math.floor(totalTimerMs / 1000);
  const timerDisplay = `${String(Math.floor(timerSecs / 60)).padStart(2, '0')}:${String(timerSecs % 60).padStart(2, '0')}`;

  const pct = Math.min(100, Math.round((qc.exerciseMinutes / settings.exerciseTargetMinutes) * 100));

  const history = Object.values(days)
    .filter((d) => (d.quickCounters?.exerciseMinutes ?? 0) > 0)
    .slice(-7)
    .reverse();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Fitness & Exercise</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Target: {settings.exerciseTargetMinutes} min · {formatDurationMinutes(qc.exerciseMinutes)} logged today
        </p>
      </div>

      <div className="glass-card" style={{ padding: 28, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: 24 }}>
        <FitnessDumbbellIllustration size={100} />
        <ProgressRing value={pct} size={132} label="Workout" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 250 }}>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#34d399', textAlign: 'center' }}>
            {timerDisplay}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {!activeTimers.workoutStartIso ? (
              <button className="btn-primary" style={{ flex: 1 }} onClick={() => onWorkoutTimer('start')}>
                <Play size={15} /> {totalTimerMs > 0 ? 'Resume' : 'Start Workout'}
              </button>
            ) : (
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => onWorkoutTimer('pause')}>
                <Pause size={15} /> Pause
              </button>
            )}
            <button className="btn-secondary" onClick={() => onWorkoutTimer('complete')}>
              <Check size={15} /> Complete
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn-secondary" onClick={() => onQuickAddCounter('exerciseMinutes', 10)}>+10m</button>
            <button className="btn-secondary" onClick={() => onQuickAddCounter('exerciseMinutes', 30)}>+30m</button>
            <button className="btn-secondary" onClick={() => onQuickAddCounter('exerciseMinutes', 60)}>+60m</button>
            {qc.exerciseMinutes > 0 && (
              <button className="btn-secondary" style={{ color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter('exerciseMinutes', -10)}>
                <RotateCcw size={14} /> Undo
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 22 }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Recent Workout History</h3>
        {history.length === 0 ? (
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>No workouts logged yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {history.map((d) => (
              <div key={d.date} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.03)' }}>
                <span>{d.date}</span>
                <strong style={{ color: '#34d399' }}>{formatDurationMinutes(d.quickCounters!.exerciseMinutes)}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
