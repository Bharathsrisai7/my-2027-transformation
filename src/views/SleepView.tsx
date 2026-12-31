import React, { useState } from 'react';
import { Moon, Sun, Edit3 } from 'lucide-react';
import type { DayRecord, UserSettings } from '../types';
import { DEFAULT_SLEEP_SESSION, formatDurationMinutes } from '../engine';
import { SleepMoonIllustration } from '../components/CategoryAnimations';
import { ProgressRing } from '../components/ProgressRing';

interface SleepViewProps {
  day: DayRecord;
  days: Record<string, DayRecord>;
  settings: UserSettings;
  onSleepAction: (action: 'start' | 'stop' | 'edit', customBedIso?: string, customWakeIso?: string) => void;
}

export const SleepView: React.FC<SleepViewProps> = ({
  day,
  days,
  settings,
  onSleepAction,
}) => {
  const sleep = { ...DEFAULT_SLEEP_SESSION, ...(day.sleep ?? {}) };
  const [bedTime, setBedTime] = useState('23:00');
  const [wakeTime, setWakeTime] = useState('07:00');

  const targetMins = settings.sleepTargetHours * 60;
  const pct = sleep.durationMinutes !== null ? Math.min(100, Math.round((sleep.durationMinutes / targetMins) * 100)) : null;

  const handleSaveManual = () => {
    const [bh, bm] = bedTime.split(':').map(Number);
    const [wh, wm] = wakeTime.split(':').map(Number);
    const wakeDate = new Date(`${day.date}T00:00:00`);
    wakeDate.setHours(wh, wm, 0, 0);
    const bedDate = new Date(`${day.date}T00:00:00`);
    bedDate.setHours(bh, bm, 0, 0);
    if (bedDate >= wakeDate) {
      bedDate.setDate(bedDate.getDate() - 1);
    }
    onSleepAction('edit', bedDate.toISOString(), wakeDate.toISOString());
  };

  const history = Object.values(days)
    .filter((d) => d.sleep?.durationMinutes !== null && d.sleep?.durationMinutes !== undefined)
    .slice(-7)
    .reverse();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Sleep Tracker</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Target: {settings.sleepTargetHours} hrs · Automatic overnight calculation
        </p>
      </div>

      <div className="glass-card" style={{ padding: 28, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <SleepMoonIllustration size={110} />
          <div style={{ fontSize: '1.15rem', fontWeight: 600, color: '#818cf8' }}>
            {sleep.isSleeping
              ? 'Sleeping...'
              : sleep.durationMinutes !== null
              ? formatDurationMinutes(sleep.durationMinutes)
              : 'Not Logged'}
          </div>
        </div>

        <ProgressRing value={pct} size={132} label="Sleep Goal" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 250 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className={sleep.isSleeping ? 'btn-secondary' : 'btn-primary'}
              style={{ flex: 1 }}
              onClick={() => onSleepAction('start')}
            >
              <Moon size={16} /> Going to Sleep
            </button>
            <button
              className={sleep.isSleeping ? 'btn-primary' : 'btn-secondary'}
              style={{ flex: 1 }}
              onClick={() => onSleepAction('stop')}
            >
              <Sun size={16} /> Woke Up
            </button>
          </div>

          <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Quick Edit:</span>
            <input type="time" className="input-field" style={{ width: 110, padding: '6px 8px' }} value={bedTime} onChange={(e) => setBedTime(e.target.value)} />
            <span>→</span>
            <input type="time" className="input-field" style={{ width: 110, padding: '6px 8px' }} value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} />
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }} onClick={handleSaveManual}>
              <Edit3 size={13} /> Save
            </button>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 22 }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Recent Sleep History</h3>
        {history.length === 0 ? (
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>No sleep sessions recorded yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {history.map((d) => (
              <div key={d.date} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.03)' }}>
                <span>{d.date}</span>
                <strong style={{ color: '#818cf8' }}>{formatDurationMinutes(d.sleep!.durationMinutes!)}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
