import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  CheckCircle2,
  Calendar,
  Target,
  Activity,
  ShieldCheck,
  Brain,
  BarChart3,
  BookOpen,
  Settings,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
} from 'lucide-react';
import type { AppState, DayRecord, GoalItem, JournalEntry, NavPage, QuickCounters, ThemeMode, UserSettings } from './types';
import {
  DEFAULT_GOALS,
  DEFAULT_PROMISES,
  DEFAULT_QUICK_COUNTERS,
  DEFAULT_SETTINGS,
  DEFAULT_SLEEP_SESSION,
  calculateDayScore,
  createEmptyDayRecord,
  evaluateMission,
  generateCoachAnalysis,
  generateDailyMissions,
  generateRecoveryTasksForDay,
  getLocalTodayDateStr,
} from './engine';
import { DashboardView } from './views/DashboardView';
import { MissionsView } from './views/MissionsView';
import { CalendarView } from './views/CalendarView';
import { GoalsView } from './views/GoalsView';
import { HabitsView } from './views/HabitsView';
import { PromisesView } from './views/PromisesView';
import { CoachView } from './views/CoachView';
import { AnalyticsView } from './views/AnalyticsView';
import { JournalView } from './views/JournalView';
import { SettingsView } from './views/SettingsView';

const STORAGE_KEY = 'my2027_transformation_v1';

function loadInitialState(): AppState {
  const localToday = getLocalTodayDateStr();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      const lastActive = parsed.lastActiveLocalDate ?? parsed.selectedDate;
      if (lastActive !== localToday) {
        const nextDays = { ...parsed.days };
        if (!nextDays[localToday]) {
          nextDays[localToday] = createEmptyDayRecord(localToday, parsed.settings, parsed.customPromises);
        }
        return {
          ...parsed,
          selectedDate: localToday,
          lastActiveLocalDate: localToday,
          days: nextDays,
        };
      }
      return parsed;
    }
  } catch {
    // ignore
  }
  return {
    theme: 'sunset-dream',
    selectedDate: localToday,
    lastActiveLocalDate: localToday,
    bestStreak: 0,
    activeTimers: { workoutStartIso: null, meditationStartIso: null },
    settings: DEFAULT_SETTINGS,
    days: {
      [localToday]: createEmptyDayRecord(localToday, DEFAULT_SETTINGS, DEFAULT_PROMISES),
    },
    goals: DEFAULT_GOALS,
    recoveryTasks: [],
    customPromises: DEFAULT_PROMISES,
    onboarded: true,
  };
}

export function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [page, setPage] = useState<NavPage>('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const ensureDay = (dateStr: string, prevState: AppState): DayRecord => {
    return (
      prevState.days[dateStr] ??
      createEmptyDayRecord(dateStr, prevState.settings, prevState.customPromises)
    );
  };

  const currentDay = ensureDay(state.selectedDate, state);

  // Calculate consistency streak
  const streak = (() => {
    let count = 0;
    const d = new Date(`${state.selectedDate}T00:00:00Z`);
    while (true) {
      const key = d.toISOString().slice(0, 10);
      const rec = state.days[key];
      if (rec && ((rec.score !== null && rec.score >= 50) || rec.isGraceDay)) {
        count++;
        d.setUTCDate(d.getUTCDate() - 1);
      } else {
        break;
      }
    }
    return count;
  })();

  const updateCurrentDay = (updater: (day: DayRecord) => DayRecord) => {
    setState((prev) => {
      const base = ensureDay(prev.selectedDate, prev);
      const updated = updater(base);
      const newRecovery = generateRecoveryTasksForDay(updated);
      const otherRecovery = prev.recoveryTasks.filter((r) => r.date !== updated.date);
      return {
        ...prev,
        days: { ...prev.days, [updated.date]: updated },
        recoveryTasks: [...otherRecovery, ...newRecovery],
      };
    });
  };

  const handleUpdateMission = (missionId: string, actualValue: number | null, notes: string) => {
    updateCurrentDay((day) => {
      const missions = day.missions.map((m) =>
        m.id === missionId ? evaluateMission({ ...m, actualValue, notes }) : m
      );
      return { ...day, missions, score: calculateDayScore(missions) };
    });
  };

  const handleOneClickToggleMission = (missionId: string) => {
    updateCurrentDay((day) => {
      const missions = day.missions.map((m) => {
        if (m.id !== missionId) return m;
        const isDone = m.status === 'Achieved';
        const nextVal = isDone ? null : m.isMaxLimit ? m.targetValue : m.targetValue;
        return evaluateMission({ ...m, actualValue: nextVal });
      });
      return { ...day, missions, score: calculateDayScore(missions) };
    });
  };

  const handleQuickAddCounter = (key: keyof QuickCounters, delta: number) => {
    updateCurrentDay((day) => {
      const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };
      const currentVal = Number(qc[key] ?? 0);
      const nextVal = Math.max(0, currentVal + delta);
      const updatedQc = { ...qc, [key]: nextVal };

      const missions = day.missions.map((m) => {
        if (key === 'cyberMinutes' && m.id.includes('cyber')) {
          return evaluateMission({ ...m, actualValue: updatedQc.cyberMinutes || null });
        }
        if (key === 'codingMinutes' && m.id.includes('coding')) {
          return evaluateMission({ ...m, actualValue: updatedQc.codingMinutes || null });
        }
        if (key === 'exerciseMinutes' && m.id.includes('exercise')) {
          return evaluateMission({ ...m, actualValue: updatedQc.exerciseMinutes || null });
        }
        if (key === 'waterGlasses' && m.id.includes('water')) {
          const litres = Number((updatedQc.waterGlasses * 0.25).toFixed(2));
          return evaluateMission({ ...m, actualValue: litres || null });
        }
        if (key === 'meditationMinutes' && m.id.includes('meditation')) {
          return evaluateMission({ ...m, actualValue: updatedQc.meditationMinutes || null });
        }
        if ((key === 'danceMinutes' || key === 'shuttleMinutes') && m.id.includes('hobby')) {
          const totalHobby = updatedQc.danceMinutes + updatedQc.shuttleMinutes;
          return evaluateMission({ ...m, actualValue: totalHobby || null });
        }
        if (key === 'gitaShlokas' && m.id.includes('gita')) {
          return evaluateMission({ ...m, actualValue: updatedQc.gitaShlokas > 0 ? updatedQc.gitaShlokas * 5 : null });
        }
        return m;
      });

      return { ...day, quickCounters: updatedQc, missions, score: calculateDayScore(missions) };
    });
  };

  const handleQuickToggleFlag = (key: keyof QuickCounters) => {
    updateCurrentDay((day) => {
      const qc: QuickCounters = { ...DEFAULT_QUICK_COUNTERS, ...(day.quickCounters ?? {}) };
      const nextBool = !Boolean(qc[key]);
      const updatedQc = { ...qc, [key]: nextBool };
      return { ...day, quickCounters: updatedQc };
    });
  };

  const handleSleepAction = (action: 'start' | 'stop' | 'edit', customBedIso?: string, customWakeIso?: string) => {
    updateCurrentDay((day) => {
      const sleep = { ...DEFAULT_SLEEP_SESSION, ...(day.sleep ?? {}) };
      const nowIso = new Date().toISOString();

      if (action === 'start') {
        return {
          ...day,
          sleep: { bedtimeIso: nowIso, wakeupIso: null, durationMinutes: null, isSleeping: true },
        };
      }

      const bedIso = action === 'edit' && customBedIso ? customBedIso : sleep.bedtimeIso ?? nowIso;
      const wakeIso = action === 'edit' && customWakeIso ? customWakeIso : nowIso;
      const diffMs = Math.max(0, new Date(wakeIso).getTime() - new Date(bedIso).getTime());
      const durationMinutes = Math.round(diffMs / 60000);
      const hours = Number((durationMinutes / 60).toFixed(2));

      const missions = day.missions.map((m) =>
        m.id.includes('sleep') ? evaluateMission({ ...m, actualValue: hours }) : m
      );

      return {
        ...day,
        sleep: { bedtimeIso: bedIso, wakeupIso: wakeIso, durationMinutes, isSleeping: false },
        missions,
        score: calculateDayScore(missions),
      };
    });
  };

  const handleTimerAction = (type: 'workout' | 'meditation', action: 'start' | 'stop') => {
    const key = type === 'workout' ? 'workoutStartIso' : 'meditationStartIso';
    if (action === 'start') {
      setState((prev) => ({
        ...prev,
        activeTimers: { ...(prev.activeTimers ?? { workoutStartIso: null, meditationStartIso: null }), [key]: new Date().toISOString() },
      }));
    } else {
      const startIso = state.activeTimers?.[key];
      const elapsedMins = startIso ? Math.max(1, Math.round((Date.now() - new Date(startIso).getTime()) / 60000)) : 0;
      setState((prev) => ({
        ...prev,
        activeTimers: { ...(prev.activeTimers ?? { workoutStartIso: null, meditationStartIso: null }), [key]: null },
      }));
      if (elapsedMins > 0) {
        handleQuickAddCounter(type === 'workout' ? 'exerciseMinutes' : 'meditationMinutes', elapsedMins);
      }
    }
  };

  const handleToggleGraceDay = (isGrace: boolean, reason?: string) => {
    updateCurrentDay((day) => ({
      ...day,
      isGraceDay: isGrace,
      graceReason: reason,
    }));
  };

  const handleRegenerateMissions = () => {
    updateCurrentDay((day) => {
      const fresh = generateDailyMissions(day.date, state.settings);
      return { ...day, missions: fresh, score: calculateDayScore(fresh) };
    });
  };

  const handleSelectDate = (dateStr: string) => {
    setState((prev) => ({
      ...prev,
      selectedDate: dateStr,
      days: prev.days[dateStr]
        ? prev.days
        : { ...prev.days, [dateStr]: createEmptyDayRecord(dateStr, prev.settings, prev.customPromises) },
    }));
    setPage('missions');
  };

  const navItems: { id: NavPage; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'missions', label: 'Today’s Missions', icon: <CheckCircle2 size={18} /> },
    { id: 'calendar', label: '2027 Calendar', icon: <Calendar size={18} /> },
    { id: 'goals', label: 'Goals', icon: <Target size={18} /> },
    { id: 'habits', label: 'Habits & Limits', icon: <Activity size={18} /> },
    { id: 'promises', label: 'Promises', icon: <ShieldCheck size={18} /> },
    { id: 'coach', label: 'AI Coach', icon: <Brain size={18} /> },
    { id: 'analytics', label: 'Reviews & Analytics', icon: <BarChart3 size={18} /> },
    { id: 'journal', label: 'Journal', icon: <BookOpen size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="app-shell">
      {/* Mobile Header */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        <header className="mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={18} color="var(--accent-gold)" />
            <span className="font-serif" style={{ fontSize: '1.2rem', fontWeight: 700 }}>My 2027</span>
          </div>
          <button className="btn-secondary" style={{ padding: 8 }} onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </header>

        <div style={{ display: 'flex', flex: 1 }}>
          {/* Sidebar */}
          <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', padding: '0 4px' }}>
              {!collapsed && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Sparkles size={20} color="var(--accent-gold)" />
                  <span className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                    My 2027
                  </span>
                </div>
              )}
              <button
                className="btn-secondary"
                style={{ padding: 7 }}
                onClick={() => setCollapsed((c) => !c)}
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
              </button>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
              {navItems.map((item) => {
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setPage(item.id);
                      setMobileOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      gap: 12,
                      padding: '11px 12px',
                      borderRadius: 12,
                      border: active ? '1px solid var(--border-glow)' : '1px solid transparent',
                      background: active ? 'linear-gradient(135deg, rgba(255,142,83,0.18), rgba(255,107,139,0.14))' : 'transparent',
                      color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      fontWeight: active ? 600 : 500,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                    }}
                    title={item.label}
                  >
                    {item.icon}
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </nav>

            {!collapsed && (
              <div style={{ padding: '12px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Active Date: <strong style={{ color: 'var(--text-primary)' }}>{state.selectedDate}</strong>
              </div>
            )}
          </aside>

          {/* Main Content */}
          <main className="main-content">
            {page === 'dashboard' && (
              <DashboardView
                day={currentDay}
                days={state.days}
                goals={state.goals}
                recoveryTasks={state.recoveryTasks}
                streak={streak}
                bestStreak={Math.max(streak, state.bestStreak ?? 0)}
                activeTimers={state.activeTimers ?? { workoutStartIso: null, meditationStartIso: null }}
                onNavigate={setPage}
                onOneClickToggleMission={handleOneClickToggleMission}
                onQuickAddCounter={handleQuickAddCounter}
                onQuickToggleFlag={handleQuickToggleFlag}
                onSleepAction={handleSleepAction}
                onTimerAction={handleTimerAction}
              />
            )}
            {page === 'missions' && (
              <MissionsView
                day={currentDay}
                onUpdateMission={handleUpdateMission}
                onToggleGraceDay={handleToggleGraceDay}
                onRegenerateMissions={handleRegenerateMissions}
              />
            )}
            {page === 'calendar' && (
              <CalendarView
                selectedDate={state.selectedDate}
                days={state.days}
                onSelectDate={handleSelectDate}
              />
            )}
            {page === 'goals' && (
              <GoalsView
                goals={state.goals}
                onToggleMilestone={(goalId, mId) =>
                  setState((prev) => ({
                    ...prev,
                    goals: prev.goals.map((g) =>
                      g.id === goalId
                        ? { ...g, milestones: g.milestones.map((m) => (m.id === mId ? { ...m, completed: !m.completed } : m)) }
                        : g
                    ),
                  }))
                }
                onAddGoal={(goal: GoalItem) => setState((prev) => ({ ...prev, goals: [goal, ...prev.goals] }))}
                onDeleteGoal={(goalId) => setState((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== goalId) }))}
              />
            )}
            {page === 'habits' && (
              <HabitsView
                day={currentDay}
                settings={state.settings}
                onUpdateSettings={(patch: Partial<UserSettings>) =>
                  setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
                }
                onUpdateMission={handleUpdateMission}
              />
            )}
            {page === 'promises' && (
              <PromisesView
                day={currentDay}
                promisesList={state.customPromises}
                onTogglePromise={(p) =>
                  updateCurrentDay((day) => ({
                    ...day,
                    promises: { ...day.promises, [p]: !day.promises[p] },
                  }))
                }
                onUpdatePromiseNotes={(notes) => updateCurrentDay((day) => ({ ...day, promiseNotes: notes }))}
                onAddPromise={(p) =>
                  setState((prev) => ({
                    ...prev,
                    customPromises: [...prev.customPromises, p],
                  }))
                }
              />
            )}
            {page === 'coach' && (
              <CoachView
                day={currentDay}
                recoveryTasks={state.recoveryTasks}
                onRunCoach={() =>
                  updateCurrentDay((day) => ({
                    ...day,
                    coachFeedback: generateCoachAnalysis(day),
                  }))
                }
                onToggleRecovery={(id) =>
                  setState((prev) => ({
                    ...prev,
                    recoveryTasks: prev.recoveryTasks.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)),
                  }))
                }
              />
            )}
            {page === 'analytics' && <AnalyticsView days={state.days} />}
            {page === 'journal' && (
              <JournalView
                day={currentDay}
                days={state.days}
                onUpdateJournal={(patch: Partial<JournalEntry>) =>
                  updateCurrentDay((day) => ({ ...day, journal: { ...day.journal, ...patch } }))
                }
                onSelectDate={handleSelectDate}
              />
            )}
            {page === 'settings' && (
              <SettingsView
                theme={state.theme}
                settings={state.settings}
                onChangeTheme={(theme: ThemeMode) => setState((prev) => ({ ...prev, theme }))}
                onUpdateSettings={(patch: Partial<UserSettings>) =>
                  setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
                }
                onExportData={() => {
                  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `my-2027-transformation-${state.selectedDate}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                onImportData={(jsonStr) => {
                  try {
                    const parsed = JSON.parse(jsonStr) as AppState;
                    if (parsed && parsed.days && parsed.settings) {
                      setState(parsed);
                    }
                  } catch {
                    alert('Invalid JSON backup file.');
                  }
                }}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
