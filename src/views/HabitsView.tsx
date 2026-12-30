import React from 'react';
import { Moon, Smartphone, Dumbbell, Droplets } from 'lucide-react';
import type { DayRecord, UserSettings } from '../types';

interface HabitsViewProps {
  day: DayRecord;
  settings: UserSettings;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onUpdateMission: (missionId: string, actualValue: number | null, notes: string) => void;
}

export const HabitsView: React.FC<HabitsViewProps> = ({
  day,
  settings,
  onUpdateSettings,
  onUpdateMission,
}) => {
  const sleep = day.missions.find((m) => m.id.includes('sleep'));
  const screen = day.missions.find((m) => m.id.includes('screen'));
  const exercise = day.missions.find((m) => m.id.includes('exercise'));
  const water = day.missions.find((m) => m.id.includes('water'));

  const cards = [
    {
      icon: <Moon size={20} />,
      color: 'var(--accent-purple)',
      title: 'Sleep Target',
      mission: sleep,
      settingKey: 'sleepTargetHours' as const,
      settingVal: settings.sleepTargetHours,
      unit: 'hrs',
      desc: 'Restorative sleep for cognitive clarity & physique recovery.',
    },
    {
      icon: <Smartphone size={20} />,
      color: 'var(--accent-coral)',
      title: 'Recreational Screen Limit',
      mission: screen,
      settingKey: 'screenTimeMaxHours' as const,
      settingVal: settings.screenTimeMaxHours,
      unit: 'hrs max',
      desc: 'Strict daily maximum for non-study screen time.',
    },
    {
      icon: <Dumbbell size={20} />,
      color: 'var(--accent-sunset)',
      title: 'Exercise & Physique',
      mission: exercise,
      settingKey: 'exerciseTargetMinutes' as const,
      settingVal: settings.exerciseTargetMinutes,
      unit: 'min',
      desc: '45–60 min daily movement. Enjoy food mindfully without restriction.',
    },
    {
      icon: <Droplets size={20} />,
      color: '#38bdf8',
      title: 'Daily Hydration',
      mission: water,
      settingKey: 'waterTargetLitres' as const,
      settingVal: settings.waterTargetLitres,
      unit: 'L',
      desc: 'Adjustable daily water intake target.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Habits & Daily Limits</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Adjust your daily targets and log today’s actuals for {day.date}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
        {cards.map((c) => (
          <div key={c.title} className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: c.color }}>
              {c.icon}
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{c.title}</h3>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{c.desc}</p>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Default Target ({c.unit})
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                className="input-field"
                value={c.settingVal}
                onChange={(e) => onUpdateSettings({ [c.settingKey]: Number(e.target.value) })}
              />
            </div>

            {c.mission && (
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                  Today’s Actual ({c.unit})
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  className="input-field"
                  placeholder="Enter actual..."
                  value={c.mission.actualValue ?? ''}
                  onChange={(e) =>
                    onUpdateMission(
                      c.mission!.id,
                      e.target.value === '' ? null : Number(e.target.value),
                      c.mission!.notes
                    )
                  }
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
