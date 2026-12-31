import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import type { DayRecord, UserSettings } from '../types';
import { computeAchievements } from '../engine';
import { AchievementTrophyIllustration, StreakFlameIllustration } from '../components/CategoryAnimations';

interface AchievementsViewProps {
  days: Record<string, DayRecord>;
  streak: number;
  bestStreak: number;
  settings: UserSettings;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  days,
  streak,
  bestStreak,
  settings,
}) => {
  const achievements = computeAchievements(days, streak, bestStreak, settings);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Achievements</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {unlockedCount} of {achievements.length} unlocked · Automatically earned from real activity
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999, background: 'rgba(255,142,83,0.14)', border: '1px solid rgba(255,142,83,0.3)' }}>
          <StreakFlameIllustration size={22} />
          <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>Streak: {streak}d · Best: {bestStreak}d</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
        {achievements.map((a) => (
          <div
            key={a.id}
            className="glass-card"
            style={{
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              borderColor: a.unlocked ? 'var(--accent-gold)' : 'var(--border-glass)',
              opacity: a.unlocked ? 1 : 0.85,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {a.unlocked ? <AchievementTrophyIllustration size={46} /> : <Award size={36} color="var(--text-muted)" />}
              <span className={`badge ${a.unlocked ? 'badge-achieved' : 'badge-unrecorded'}`}>
                {a.unlocked ? <><CheckCircle2 size={12} /> Unlocked</> : a.currentLabel}
              </span>
            </div>
            <div>
              <h3 style={{ fontSize: '1.12rem', fontWeight: 600 }}>{a.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>{a.subtitle}</p>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${a.progress}%`,
                  height: '100%',
                  background: a.unlocked ? 'var(--status-achieved)' : 'linear-gradient(90deg, var(--accent-sunset), var(--accent-gold))',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
