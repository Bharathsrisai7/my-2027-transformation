import React from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { DayRecord, QuickCounters, UserSettings } from '../types';
import { DEFAULT_QUICK_COUNTERS } from '../engine';
import { WaterGlassIllustration } from '../components/CategoryAnimations';

interface WaterViewProps {
  day: DayRecord;
  settings: UserSettings;
  onAddWaterMl: (deltaMl: number) => void;
  onResetWater: () => void;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
}

export const WaterView: React.FC<WaterViewProps> = ({
  day,
  settings,
  onAddWaterMl,
  onResetWater,
  onUpdateSettings,
}) => {
  const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };
  const targetMl = Math.round(settings.waterTargetLitres * 1000);
  const consumedMl = qc.waterMl ?? qc.waterGlasses * 250;
  const remainingMl = Math.max(0, targetMl - consumedMl);
  const pct = targetMl > 0 ? Math.min(100, Math.round((consumedMl / targetMl) * 100)) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Hydration Tracker</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            One-tap water tracking · {day.date}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Daily Target (L):</span>
          <input
            type="number"
            step="0.25"
            min="0.5"
            className="input-field"
            style={{ width: 90, padding: '6px 10px' }}
            value={settings.waterTargetLitres}
            onChange={(e) => onUpdateSettings({ waterTargetLitres: Math.max(0.5, Number(e.target.value)) })}
          />
        </div>
      </div>

      <div className="glass-card" style={{ padding: 28, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: 28 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <WaterGlassIllustration size={150} progress={pct} />
          {pct >= 100 && (
            <span className="badge badge-achieved" style={{ fontSize: '0.84rem', padding: '6px 14px' }}>
              <Sparkles size={14} /> Daily Hydration Goal Reached!
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 260, flex: 1, maxWidth: 420 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            <div style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Consumed</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#38bdf8' }}>{consumedMl} ml</div>
            </div>
            <div style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Remaining</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{remainingMl} ml</div>
            </div>
            <div style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Progress</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{pct}%</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="btn-primary" onClick={() => onAddWaterMl(100)}>+100 ml</button>
            <button className="btn-primary" onClick={() => onAddWaterMl(250)}>+250 ml</button>
            <button className="btn-primary" onClick={() => onAddWaterMl(500)}>+500 ml</button>
            <button className="btn-secondary" onClick={() => onAddWaterMl(-250)} disabled={consumedMl <= 0}>
              <RotateCcw size={14} /> Undo
            </button>
            <button className="btn-secondary" onClick={onResetWater} disabled={consumedMl <= 0}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
