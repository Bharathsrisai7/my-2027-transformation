import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Brain,
  BookOpen,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
  Target,
  Moon,
  Sparkles,
  Music,
  Play,
  Square,
  RotateCcw,
  Droplets,
  Edit3,
  Check,
} from 'lucide-react';
import type { ActiveTimers, DayRecord, GoalItem, NavPage, QuickCounters, RecoveryTask } from '../types';
import { DEFAULT_QUICK_COUNTERS, DEFAULT_SLEEP_SESSION, formatDurationMinutes } from '../engine';
import { HeroBanner } from '../components/HeroBanner';
import { ProgressRing } from '../components/ProgressRing';

interface DashboardViewProps {
  day: DayRecord;
  days: Record<string, DayRecord>;
  goals: GoalItem[];
  recoveryTasks: RecoveryTask[];
  streak: number;
  bestStreak: number;
  activeTimers: ActiveTimers;
  onNavigate: (page: NavPage) => void;
  onOneClickToggleMission: (missionId: string) => void;
  onQuickAddCounter: (key: keyof QuickCounters, delta: number) => void;
  onQuickToggleFlag: (key: keyof QuickCounters) => void;
  onSleepAction: (action: 'start' | 'stop' | 'edit', customBedIso?: string, customWakeIso?: string) => void;
  onTimerAction: (type: 'workout' | 'meditation', action: 'start' | 'stop') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  day,
  days,
  goals,
  recoveryTasks,
  streak,
  bestStreak,
  activeTimers,
  onNavigate,
  onOneClickToggleMission,
  onQuickAddCounter,
  onQuickToggleFlag,
  onSleepAction,
  onTimerAction,
}) => {
  const [nowTick, setNowTick] = useState(Date.now());
  const [editingSleep, setEditingSleep] = useState(false);
  const [bedInput, setBedInput] = useState('');
  const [wakeInput, setWakeInput] = useState('');

  useEffect(() => {
    if (!activeTimers.workoutStartIso && !activeTimers.meditationStartIso) return;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [activeTimers.workoutStartIso, activeTimers.meditationStartIso]);

  const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };
  const sleep = { ...DEFAULT_SLEEP_SESSION, ...(day.sleep ?? {}) };

  const totalStudyMins = qc.btechMinutes + qc.cyberMinutes + qc.codingMinutes + qc.skillMinutes;
  const totalHobbyMins = qc.danceMinutes + qc.shuttleMinutes;
  const completedCount = day.missions.filter((m) => m.status === 'Achieved').length;
  const remainingCount = day.missions.length - completedCount;

  const pendingRecovery = recoveryTasks.filter((r) => !r.completed);

  const formatElapsed = (startIso: string | null) => {
    if (!startIso) return '00:00';
    const secs = Math.max(0, Math.floor((nowTick - new Date(startIso).getTime()) / 1000));
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  // Last 7 days mini bar chart
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(`${day.date}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return {
      label: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
      score: days[key]?.score ?? null,
    };
  });

  const upcomingMilestones = goals
    .flatMap((g) => g.milestones.filter((m) => !m.completed).map((m) => ({ ...m, goalTitle: g.title, deadline: g.deadline })))
    .slice(0, 4);

  const quickBtnStyle: React.CSSProperties = {
    padding: '6px 10px',
    borderRadius: 10,
    fontSize: '0.76rem',
    fontWeight: 600,
    border: '1px solid var(--border-glass)',
    background: 'rgba(255,255,255,0.05)',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <HeroBanner
        selectedDate={day.date}
        score={day.score}
        streak={streak}
        onGoToMissions={() => onNavigate('missions')}
      />

      {/* Priority 1: One-Click Daily Tasks + Completion Ring */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        <div className="glass-card" style={{ padding: 24, gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 600 }}>Today’s One-Click Tasks</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {completedCount} completed · {remainingCount} remaining · Click once to complete, click again to undo
              </p>
            </div>
            <button className="btn-secondary" onClick={() => onNavigate('missions')}>
              All Missions <ArrowRight size={15} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {day.missions.map((m) => {
              const isDone = m.status === 'Achieved';
              return (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 14,
                    background: isDone ? 'var(--status-achieved-bg)' : 'rgba(255,255,255,0.03)',
                    border: isDone ? '1px solid var(--status-achieved)' : '1px solid var(--border-glass)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <button
                      onClick={() => onOneClickToggleMission(m.id)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        border: isDone ? 'none' : '1px solid var(--border-glass)',
                        background: isDone ? 'var(--status-achieved)' : 'rgba(255,255,255,0.06)',
                        color: isDone ? '#0b0e1d' : 'var(--text-muted)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                      title={isDone ? 'Click to undo' : 'Click to complete'}
                    >
                      <Check size={16} />
                    </button>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem', textDecoration: isDone ? 'line-through' : 'none' }}>
                        {m.title}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        Target: {m.targetValue} {m.unit} {m.actualValue !== null ? `· Logged: ${m.actualValue} ${m.unit}` : ''}
                      </div>
                    </div>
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
              );
            })}
          </div>
        </div>

        <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <ProgressRing value={day.score} size={148} label="Daily Score" sublabel={day.isGraceDay ? 'Grace Day' : undefined} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 600, fontSize: '1rem', color: '#22d3ee' }}>Daily Progress</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {completedCount} of {day.missions.length} tasks completed
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', marginTop: 4 }}>
              Streak: {streak}d · Best: {bestStreak}d
            </div>
          </div>
        </div>
      </div>

      {/* Quick-Action Command Center (<5 min daily tracking) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
        {/* Education Tracker - Blue */}
        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#38bdf8' }}>
              <BookOpen size={18} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Education Tracker</h3>
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#38bdf8' }}>
              Total: {formatDurationMinutes(totalStudyMins)}
            </span>
          </div>

          {[
            { label: 'B.Tech Studies', key: 'btechMinutes' as const, val: qc.btechMinutes },
            { label: 'Cyber Security', key: 'cyberMinutes' as const, val: qc.cyberMinutes },
            { label: 'Coding Practice', key: 'codingMinutes' as const, val: qc.codingMinutes },
            { label: 'Skill Development', key: 'skillMinutes' as const, val: qc.skillMinutes },
          ].map((item) => (
            <div key={item.key} style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                <span>{item.label}</span>
                <strong>{formatDurationMinutes(item.val)}</strong>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter(item.key, 15)}>+15m</button>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter(item.key, 30)}>+30m</button>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter(item.key, 60)}>+60m</button>
                {item.val > 0 && (
                  <button style={{ ...quickBtnStyle, color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter(item.key, -15)}>
                    <RotateCcw size={12} /> Undo
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Health & Fitness - Green */}
        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#34d399' }}>
              <HeartPulse size={18} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Health & Fitness</h3>
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#34d399' }}>
              {formatDurationMinutes(qc.exerciseMinutes)}
            </span>
          </div>

          <div style={{ padding: '10px', borderRadius: 10, background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
              <span>Exercise & Workout Timer</span>
              <strong>{activeTimers.workoutStartIso ? formatElapsed(activeTimers.workoutStartIso) : `${qc.exerciseMinutes}m`}</strong>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {!activeTimers.workoutStartIso ? (
                <button style={{ ...quickBtnStyle, background: 'rgba(52,211,153,0.16)', color: '#34d399' }} onClick={() => onTimerAction('workout', 'start')}>
                  <Play size={12} /> Start Workout
                </button>
              ) : (
                <button style={{ ...quickBtnStyle, background: 'rgba(251,113,133,0.2)', color: '#fb7185' }} onClick={() => onTimerAction('workout', 'stop')}>
                  <Square size={12} /> Stop Workout
                </button>
              )}
              <button style={quickBtnStyle} onClick={() => onQuickAddCounter('exerciseMinutes', 10)}>+10m</button>
              <button style={quickBtnStyle} onClick={() => onQuickAddCounter('exerciseMinutes', 30)}>+30m</button>
              <button style={quickBtnStyle} onClick={() => onQuickAddCounter('exerciseMinutes', 60)}>+60m</button>
              {qc.exerciseMinutes > 0 && (
                <button style={{ ...quickBtnStyle, color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter('exerciseMinutes', -10)}>
                  <RotateCcw size={12} /> Undo
                </button>
              )}
            </div>
          </div>

          <div style={{ padding: '10px', borderRadius: 10, background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Droplets size={14} color="#38bdf8" /> Water Intake</span>
              <strong>{qc.waterGlasses} glasses ({(qc.waterGlasses * 0.25).toFixed(2)}L)</strong>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <button style={quickBtnStyle} onClick={() => onQuickAddCounter('waterGlasses', 1)}>+1 Glass</button>
              <button style={quickBtnStyle} onClick={() => onQuickAddCounter('waterGlasses', 2)}>+2 Glasses</button>
              {qc.waterGlasses > 0 && (
                <button style={{ ...quickBtnStyle, color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter('waterGlasses', -1)}>
                  <RotateCcw size={12} /> Undo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sleep Tracker - Indigo */}
        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#818cf8' }}>
              <Moon size={18} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Sleep Tracker</h3>
            </div>
            <button style={quickBtnStyle} onClick={() => setEditingSleep((e) => !e)}>
              <Edit3 size={12} /> Edit
            </button>
          </div>

          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {sleep.isSleeping ? (
              <span style={{ color: '#818cf8', fontWeight: 600 }}>
                Sleep tracking started at {new Date(sleep.bedtimeIso!).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            ) : sleep.durationMinutes !== null ? (
              <span>
                Total Sleep: <strong style={{ color: '#818cf8' }}>{formatDurationMinutes(sleep.durationMinutes)}</strong>
              </span>
            ) : (
              <span>Tap Going to Sleep at bedtime, Woke Up in the morning.</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={sleep.isSleeping ? 'btn-secondary' : 'btn-primary'}
              style={{ flex: 1 }}
              onClick={() => onSleepAction('start')}
            >
              Going to Sleep
            </button>
            <button
              className={sleep.isSleeping ? 'btn-primary' : 'btn-secondary'}
              style={{ flex: 1 }}
              onClick={() => onSleepAction('stop')}
            >
              Woke Up
            </button>
          </div>

          {editingSleep && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 6 }}>
              <input type="datetime-local" className="input-field" value={bedInput} onChange={(e) => setBedInput(e.target.value)} />
              <input type="datetime-local" className="input-field" value={wakeInput} onChange={(e) => setWakeInput(e.target.value)} />
              <button
                className="btn-secondary"
                onClick={() => {
                  if (bedInput && wakeInput) {
                    onSleepAction('edit', new Date(bedInput).toISOString(), new Date(wakeInput).toISOString());
                    setEditingSleep(false);
                  }
                }}
              >
                Save Sleep Times
              </button>
            </div>
          )}
        </div>

        {/* Personal Promises - Orange */}
        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#ff8e53' }}>
            <ShieldCheck size={18} />
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Personal Promises</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
              <span>Bhagavad Gita ({qc.gitaShlokas} shlokas)</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter('gitaShlokas', 1)}>+1 Shloka</button>
                {qc.gitaShlokas > 0 && (
                  <button style={{ ...quickBtnStyle, color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter('gitaShlokas', -1)}>Undo</button>
                )}
              </div>
            </div>
            <button
              style={{ ...quickBtnStyle, justifyContent: 'space-between', width: '100%', padding: '10px 12px', background: qc.disciplineDone ? 'var(--status-achieved-bg)' : undefined }}
              onClick={() => onQuickToggleFlag('disciplineDone')}
            >
              <span>Discipline</span>
              <span>{qc.disciplineDone ? '✓ Completed (Undo)' : 'Complete'}</span>
            </button>
            <button
              style={{ ...quickBtnStyle, justifyContent: 'space-between', width: '100%', padding: '10px 12px', background: qc.dailyPromiseDone ? 'var(--status-achieved-bg)' : undefined }}
              onClick={() => onQuickToggleFlag('dailyPromiseDone')}
            >
              <span>Daily Promise</span>
              <span>{qc.dailyPromiseDone ? '✓ Completed (Undo)' : 'Complete'}</span>
            </button>
          </div>
        </div>

        {/* Spirituality - Purple */}
        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#a78bfa' }}>
            <Sparkles size={18} />
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Spirituality</h3>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              style={{ ...quickBtnStyle, background: qc.prayerDone ? 'var(--status-achieved-bg)' : undefined }}
              onClick={() => onQuickToggleFlag('prayerDone')}
            >
              {qc.prayerDone ? '✓ Prayer Done' : 'Prayer'}
            </button>
            <button
              style={{ ...quickBtnStyle, background: qc.spiritualLearningDone ? 'var(--status-achieved-bg)' : undefined }}
              onClick={() => onQuickToggleFlag('spiritualLearningDone')}
            >
              {qc.spiritualLearningDone ? '✓ Spiritual Learning' : 'Spiritual Learning'}
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
            <span>Meditation: <strong>{activeTimers.meditationStartIso ? formatElapsed(activeTimers.meditationStartIso) : `${qc.meditationMinutes}m`}</strong></span>
            {!activeTimers.meditationStartIso ? (
              <button style={{ ...quickBtnStyle, background: 'rgba(167,139,250,0.18)', color: '#a78bfa' }} onClick={() => onTimerAction('meditation', 'start')}>
                <Play size={12} /> Start
              </button>
            ) : (
              <button style={{ ...quickBtnStyle, background: 'rgba(251,113,133,0.2)', color: '#fb7185' }} onClick={() => onTimerAction('meditation', 'stop')}>
                <Square size={12} /> Stop
              </button>
            )}
          </div>
        </div>

        {/* Hobbies - Pink */}
        <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f472b6' }}>
              <Music size={18} />
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Hobbies</h3>
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f472b6' }}>
              Total: {formatDurationMinutes(totalHobbyMins)}
            </span>
          </div>

          {[
            { label: 'Dance', key: 'danceMinutes' as const, val: qc.danceMinutes },
            { label: 'Shuttle', key: 'shuttleMinutes' as const, val: qc.shuttleMinutes },
          ].map((h) => (
            <div key={h.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', gap: 8, flexWrap: 'wrap' }}>
              <span>{h.label}: <strong>{h.val}m</strong></span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter(h.key, 15)}>+15m</button>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter(h.key, 30)}>+30m</button>
                <button style={quickBtnStyle} onClick={() => onQuickAddCounter(h.key, 60)}>+60m</button>
                {h.val > 0 && (
                  <button style={{ ...quickBtnStyle, color: 'var(--status-missed)' }} onClick={() => onQuickAddCounter(h.key, -15)}>Undo</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coach Feedback, Recovery Alerts, Weekly Graph & Milestones */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        <div className="glass-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-gold)' }}>
              <Brain size={18} />
              <h3 style={{ fontSize: '1.15rem' }}>AI Personal Coach</h3>
            </div>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }} onClick={() => onNavigate('coach')}>
              Full Review
            </button>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {day.coachFeedback?.summary ?? 'Use the quick-action buttons above and open AI Coach for your honest, data-backed review.'}
          </p>
        </div>

        <div className="glass-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-missed)', marginBottom: 12 }}>
            <AlertTriangle size={18} />
            <h3 style={{ fontSize: '1.15rem' }}>Accountability ({pendingRecovery.length})</h3>
          </div>
          {pendingRecovery.length === 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--status-achieved)' }}>
              <CheckCircle2 size={16} /> No pending recovery tasks. Stay disciplined.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {pendingRecovery.slice(0, 3).map((r) => (
                <div key={r.id} style={{ fontSize: '0.84rem', padding: '8px 10px', borderRadius: 10, background: 'var(--status-missed-bg)', color: 'var(--text-primary)' }}>
                  <strong>{r.date}:</strong> {r.title}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: 14 }}>7-Day Progress</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 110, gap: 8, paddingTop: 10 }}>
            {last7Days.map((item, idx) => (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 26,
                    height: `${item.score === null ? 8 : Math.max(12, item.score)}%`,
                    borderRadius: 6,
                    background:
                      item.score === null
                        ? 'rgba(148,163,184,0.2)'
                        : item.score >= 80
                        ? 'var(--status-achieved)'
                        : item.score >= 50
                        ? 'var(--status-partial)'
                        : 'var(--status-missed)',
                    transition: 'height 0.4s ease',
                  }}
                  title={item.score === null ? 'Not recorded' : `${item.score}%`}
                />
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-sunset)', marginBottom: 12 }}>
            <Target size={18} />
            <h3 style={{ fontSize: '1.15rem' }}>Upcoming Milestones</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {upcomingMilestones.map((m) => (
              <div key={m.id} style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span>• {m.title}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0 }}>{m.deadline}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
