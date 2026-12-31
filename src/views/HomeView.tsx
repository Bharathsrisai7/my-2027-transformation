import React, { useEffect, useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import type { DayRecord, GoalItem, NavPage, QuickCounters, UserSettings } from '../types';
import {
  DEFAULT_QUICK_COUNTERS,
  DEFAULT_SLEEP_SESSION,
  computeAchievements,
  formatDurationMinutes,
  get2027DayInfo,
  getQuoteForDate,
} from '../engine';
import { ProgressRing } from '../components/ProgressRing';
import {
  AchievementTrophyIllustration,
  EducationBookIllustration,
  FitnessDumbbellIllustration,
  GoalsTargetIllustration,
  MotivationLotusIllustration,
  PromisesShieldIllustration,
  SleepMoonIllustration,
  StreakFlameIllustration,
  WaterGlassIllustration,
} from '../components/CategoryAnimations';

interface HomeViewProps {
  day: DayRecord;
  days: Record<string, DayRecord>;
  goals: GoalItem[];
  settings: UserSettings;
  streak: number;
  bestStreak: number;
  onNavigate: (page: NavPage) => void;
  onOneClickToggleMission: (missionId: string) => void;
  onAddWaterMl: (deltaMl: number) => void;
  onQuickAddCounter: (key: keyof QuickCounters, delta: number) => void;
  onSleepAction: (action: 'start' | 'stop') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  day,
  days,
  goals,
  settings,
  streak,
  bestStreak,
  onNavigate,
  onOneClickToggleMission,
  onAddWaterMl,
  onQuickAddCounter,
  onSleepAction,
}) => {
  const [nowTime, setNowTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNowTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const { dayNumber, daysRemaining } = get2027DayInfo(day.date);
  const quote = getQuoteForDate(day.date);
  const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };
  const sleep = { ...DEFAULT_SLEEP_SESSION, ...(day.sleep ?? {}) };

  const targetWaterMl = Math.round(settings.waterTargetLitres * 1000);
  const waterMl = qc.waterMl ?? qc.waterGlasses * 250;
  const waterPct = targetWaterMl > 0 ? Math.min(100, Math.round((waterMl / targetWaterMl) * 100)) : 0;

  const sleepPct = sleep.durationMinutes !== null
    ? Math.min(100, Math.round((sleep.durationMinutes / (settings.sleepTargetHours * 60)) * 100))
    : 0;

  const fitnessPct = Math.min(100, Math.round((qc.exerciseMinutes / settings.exerciseTargetMinutes) * 100));

  const studyMins = qc.btechMinutes + qc.cyberMinutes + qc.codingMinutes + qc.skillMinutes;
  const studyTargetMins = settings.cyberSecTargetMinutes + settings.codingTargetMinutes;
  const studyPct = studyTargetMins > 0 ? Math.min(100, Math.round((studyMins / studyTargetMins) * 100)) : 0;

  const allMilestones = goals.flatMap((g) => g.milestones);
  const doneMilestones = allMilestones.filter((m) => m.completed).length;
  const goalsPct = allMilestones.length > 0 ? Math.round((doneMilestones / allMilestones.length) * 100) : 0;

  const promisesTotal = Object.keys(day.promises).length;
  const promisesDone = Object.values(day.promises).filter(Boolean).length;
  const promisesPct = promisesTotal > 0 ? Math.round((promisesDone / promisesTotal) * 100) : 0;

  const achievements = computeAchievements(days, streak, bestStreak, settings);
  const unlockedAchievements = achievements.filter((a) => a.unlocked);
  const achPct = Math.round((unlockedAchievements.length / achievements.length) * 100);

  const completedTasks = day.missions.filter((m) => m.status === 'Achieved').length;
  const todayCompletionPct = day.missions.length > 0 ? Math.round((completedTasks / day.missions.length) * 100) : 0;

  const formattedDate = nowTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const formattedTime = nowTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const categoryCards: {
    page: NavPage;
    title: string;
    stat: string;
    pct: number;
    color: string;
    illustration: React.ReactNode;
    quickLabel: string;
    onQuick: () => void;
  }[] = [
    {
      page: 'water',
      title: 'Water',
      stat: `${waterMl} / ${targetWaterMl} ml`,
      pct: waterPct,
      color: '#38bdf8',
      illustration: <WaterGlassIllustration size={52} progress={waterPct} />,
      quickLabel: '+250 ml',
      onQuick: () => onAddWaterMl(250),
    },
    {
      page: 'sleep',
      title: 'Sleep',
      stat: sleep.isSleeping ? 'Sleeping...' : sleep.durationMinutes !== null ? formatDurationMinutes(sleep.durationMinutes) : 'Not logged',
      pct: sleepPct,
      color: '#818cf8',
      illustration: <SleepMoonIllustration size={52} />,
      quickLabel: sleep.isSleeping ? 'Woke Up' : 'Sleep',
      onQuick: () => onSleepAction(sleep.isSleeping ? 'stop' : 'start'),
    },
    {
      page: 'fitness',
      title: 'Fitness',
      stat: `${qc.exerciseMinutes} / ${settings.exerciseTargetMinutes} min`,
      pct: fitnessPct,
      color: '#34d399',
      illustration: <FitnessDumbbellIllustration size={52} />,
      quickLabel: '+15 min',
      onQuick: () => onQuickAddCounter('exerciseMinutes', 15),
    },
    {
      page: 'education',
      title: 'Education',
      stat: formatDurationMinutes(studyMins),
      pct: studyPct,
      color: '#38bdf8',
      illustration: <EducationBookIllustration size={52} />,
      quickLabel: '+15 min',
      onQuick: () => onQuickAddCounter('cyberMinutes', 15),
    },
    {
      page: 'goals',
      title: 'Goals',
      stat: `${doneMilestones}/${allMilestones.length} milestones`,
      pct: goalsPct,
      color: '#e8c587',
      illustration: <GoalsTargetIllustration size={52} />,
      quickLabel: 'Open',
      onQuick: () => onNavigate('goals'),
    },
    {
      page: 'promises',
      title: 'Promises',
      stat: `${promisesDone}/${promisesTotal} kept`,
      pct: promisesPct,
      color: '#ff8e53',
      illustration: <PromisesShieldIllustration size={52} />,
      quickLabel: 'Check-in',
      onQuick: () => onNavigate('promises'),
    },
    {
      page: 'achievements',
      title: 'Achievements',
      stat: `${unlockedAchievements.length}/${achievements.length} unlocked`,
      pct: achPct,
      color: '#fbbf24',
      illustration: <AchievementTrophyIllustration size={52} />,
      quickLabel: 'View',
      onQuick: () => onNavigate('achievements'),
    },
    {
      page: 'motivation',
      title: 'Motivation',
      stat: '2027 Vision',
      pct: 100,
      color: '#f472b6',
      illustration: <MotivationLotusIllustration size={52} />,
      quickLabel: 'Inspire',
      onQuick: () => onNavigate('motivation'),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Animated Welcome Hero */}
      <div
        className="glass-card"
        style={{
          padding: '26px 28px',
          background:
            'linear-gradient(125deg, rgba(255, 107, 139, 0.22) 0%, rgba(255, 142, 83, 0.18) 35%, rgba(67, 36, 118, 0.45) 75%, rgba(11, 14, 29, 0.85) 100%)',
          border: '1px solid rgba(232, 197, 135, 0.28)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div style={{ maxWidth: 640 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span className="badge" style={{ background: 'rgba(232,197,135,0.16)', color: 'var(--accent-gold)' }}>
              {formattedDate} · {formattedTime}
            </span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-primary)' }}>
              Day {dayNumber}/365 · {daysRemaining}d left
            </span>
            <span className="badge" style={{ background: 'rgba(255,142,83,0.18)', color: 'var(--accent-sunset)' }}>
              <StreakFlameIllustration size={16} /> {streak}d Streak
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              background: 'linear-gradient(90deg, #fff8eb 0%, #e8c587 60%, #ffb4a2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 8,
            }}
          >
            MY 2027 – THE YEAR OF TRANSFORMATION
          </h1>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: 16 }}>
            “{quote}”
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="btn-primary" onClick={() => onNavigate('missions')}>
              Start My Day <ArrowRight size={15} />
            </button>
            <button className="btn-secondary" onClick={() => onNavigate('calendar')}>
              2027 Calendar
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <ProgressRing value={day.score ?? todayCompletionPct} size={124} label="Today" sublabel={`${completedTasks}/${day.missions.length} tasks`} />
        </div>
      </div>

      {/* 8 Interactive Category Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
        {categoryCards.map((c) => (
          <div
            key={c.title}
            className="glass-card glass-card-interactive"
            style={{ padding: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}
            onClick={() => onNavigate(c.page)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {c.illustration}
              <button
                className="btn-secondary"
                style={{ padding: '5px 10px', fontSize: '0.74rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  c.onQuick();
                }}
              >
                {c.quickLabel}
              </button>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1rem' }}>{c.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.stat}</div>
            </div>
            <div style={{ height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div style={{ width: `${c.pct}%`, height: '100%', background: c.color, transition: 'width 0.4s ease' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Compact Today's Tasks + Upcoming Goals & Recent Achievements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.15rem' }}>Today’s Tasks ({completedTasks}/{day.missions.length})</h3>
            <button className="btn-secondary" style={{ padding: '5px 10px', fontSize: '0.76rem' }} onClick={() => onNavigate('missions')}>
              All <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {day.missions.slice(0, 5).map((m) => {
              const done = m.status === 'Achieved';
              return (
                <button
                  key={m.id}
                  onClick={() => onOneClickToggleMission(m.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '9px 12px',
                    borderRadius: 12,
                    border: done ? '1px solid var(--status-achieved)' : '1px solid var(--border-glass)',
                    background: done ? 'var(--status-achieved-bg)' : 'rgba(255,255,255,0.03)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: '0.86rem', fontWeight: 500, textDecoration: done ? 'line-through' : 'none' }}>
                    {m.title}
                  </span>
                  <span style={{ color: done ? 'var(--status-achieved)' : 'var(--text-muted)' }}>
                    <Check size={16} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h3 style={{ fontSize: '1.1rem' }}>Upcoming Goals</h3>
              <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => onNavigate('goals')}>Open</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {goals.slice(0, 3).map((g) => (
                <div key={g.id} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>• {g.title}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{g.deadline}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h3 style={{ fontSize: '1.1rem' }}>Recent Achievements</h3>
              <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => onNavigate('achievements')}>All</button>
            </div>
            {unlockedAchievements.length === 0 ? (
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Complete your first task to unlock your first badge.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {unlockedAchievements.slice(0, 3).map((a) => (
                  <span key={a.id} className="badge badge-achieved">{a.title}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
