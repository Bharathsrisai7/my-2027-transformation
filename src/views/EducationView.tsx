import React, { useEffect, useState } from 'react';
import { Play, Pause, Check, RotateCcw } from 'lucide-react';
import type { ActiveTimers, DayRecord, QuickCounters } from '../types';
import { DEFAULT_QUICK_COUNTERS, formatDurationMinutes } from '../engine';
import { EducationBookIllustration } from '../components/CategoryAnimations';

interface EducationViewProps {
  day: DayRecord;
  activeTimers: ActiveTimers;
  onQuickAddCounter: (key: keyof QuickCounters, delta: number) => void;
  onStudyTimer: (action: 'start' | 'pause' | 'finish', subject?: 'btechMinutes' | 'cyberMinutes' | 'codingMinutes' | 'skillMinutes') => void;
}

const SUBJECTS: { key: 'btechMinutes' | 'cyberMinutes' | 'codingMinutes' | 'skillMinutes'; label: string }[] = [
  { key: 'btechMinutes', label: 'B.Tech Studies' },
  { key: 'cyberMinutes', label: 'Cyber Security' },
  { key: 'codingMinutes', label: 'Coding Practice' },
  { key: 'skillMinutes', label: 'Skill Development' },
];

export const EducationView: React.FC<EducationViewProps> = ({
  day,
  activeTimers,
  onQuickAddCounter,
  onStudyTimer,
}) => {
  const [nowTick, setNowTick] = useState(Date.now());
  const [selectedSubject, setSelectedSubject] = useState<'btechMinutes' | 'cyberMinutes' | 'codingMinutes' | 'skillMinutes'>(
    activeTimers.studySubject ?? 'cyberMinutes'
  );
  const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };

  useEffect(() => {
    if (!activeTimers.studyStartIso) return;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [activeTimers.studyStartIso]);

  const runningMs = activeTimers.studyStartIso
    ? Math.max(0, nowTick - new Date(activeTimers.studyStartIso).getTime())
    : 0;
  const totalTimerMs = (activeTimers.studyPausedMs ?? 0) + runningMs;
  const timerSecs = Math.floor(totalTimerMs / 1000);
  const timerDisplay = `${String(Math.floor(timerSecs / 60)).padStart(2, '0')}:${String(timerSecs % 60).padStart(2, '0')}`;

  const totalStudyMins = qc.btechMinutes + qc.cyberMinutes + qc.codingMinutes + qc.skillMinutes;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Education & Study</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Total Today: <strong style={{ color: '#38bdf8' }}>{formatDurationMinutes(totalStudyMins)}</strong>
        </p>
      </div>

      {/* Study Timer Card */}
      <div className="glass-card" style={{ padding: 26, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: 24 }}>
        <EducationBookIllustration size={96} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 260 }}>
          <select
            className="input-field"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value as typeof selectedSubject)}
          >
            {SUBJECTS.map((s) => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>

          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#38bdf8', textAlign: 'center' }}>
            {timerDisplay}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {!activeTimers.studyStartIso ? (
              <button className="btn-primary" style={{ flex: 1 }} onClick={() => onStudyTimer('start', selectedSubject)}>
                <Play size={15} /> {totalTimerMs > 0 ? 'Resume' : 'Start'}
              </button>
            ) : (
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => onStudyTimer('pause', selectedSubject)}>
                <Pause size={15} /> Pause
              </button>
            )}
            <button className="btn-secondary" onClick={() => onStudyTimer('finish', selectedSubject)}>
              <Check size={15} /> Finish
            </button>
          </div>
        </div>
      </div>

      {/* Subject Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {SUBJECTS.map((s) => {
          const val = qc[s.key];
          return (
            <div key={s.key} className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.1rem' }}>{s.label}</h3>
                <strong style={{ color: '#38bdf8' }}>{formatDurationMinutes(val)}</strong>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn-secondary" onClick={() => onQuickAddCounter(s.key, 15)}>+15m</button>
                <button className="btn-secondary" onClick={() => onQuickAddCounter(s.key, 30)}>+30m</button>
                <button className="btn-secondary" onClick={() => onQuickAddCounter(s.key, 60)}>+60m</button>
                {val > 0 && (
                  <button className="btn-secondary" style={{ color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter(s.key, -15)}>
                    <RotateCcw size={13} /> Undo
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
