import type {
  AchievementItem,
  CoachAnalysis,
  DayRecord,
  GoalItem,
  JournalEntry,
  Mission,
  QuickCounters,
  RecoveryTask,
  SleepSession,
  UserSettings,
} from './types';

export const DEFAULT_PROMISES: string[] = [
  'Stay disciplined and consistent',
  'Avoid procrastination',
  'Respect time',
  'Keep personal commitments',
  'Choose happiness',
  'Become the best version of myself',
];

export const DEFAULT_SETTINGS: UserSettings = {
  name: 'Transformer',
  availableHoursPerDay: 5,
  collegeSchedule: '9:00 AM – 3:30 PM (Mon–Fri)',
  waterTargetLitres: 2.5,
  sleepTargetHours: 8,
  screenTimeMaxHours: 2,
  exerciseTargetMinutes: 45,
  cyberSecTargetMinutes: 60,
  codingTargetMinutes: 45,
  gitaTargetMinutes: 15,
  meditationTargetMinutes: 10,
  hobbyTargetMinutes: 30,
  reminders: {
    morningBriefing: '07:00',
    afternoonCheck: '14:00',
    eveningAlert: '19:30',
    nightlyReview: '21:45',
    browserNotifications: false,
  },
};

export const DEFAULT_GOALS: GoalItem[] = [
  {
    id: 'goal-cyber',
    category: 'Education & Cyber Security',
    title: 'Master Cyber Security, Linux & Networking',
    description: 'Build strong foundations in Python, Java, Linux, Unix, Networking, and hands-on Cyber Security labs for placements.',
    deadline: '2027-11-30',
    milestones: [
      { id: 'm1', title: 'Complete Linux & Unix command-line mastery', completed: false },
      { id: 'm2', title: 'Finish Networking fundamentals & packet analysis', completed: false },
      { id: 'm3', title: 'Complete 30+ Cyber Security practical labs', completed: false },
      { id: 'm4', title: 'Earn core Cyber Security certification', completed: false },
    ],
  },
  {
    id: 'goal-coding',
    category: 'Education & Cyber Security',
    title: 'Python, Java & Placement Problem Solving',
    description: 'Daily coding practice, data structures, and real-world projects.',
    deadline: '2027-10-15',
    milestones: [
      { id: 'm5', title: 'Solve 150+ coding problems across Python & Java', completed: false },
      { id: 'm6', title: 'Build 2 portfolio-ready security/software projects', completed: false },
    ],
  },
  {
    id: 'goal-health',
    category: 'Health & Fitness',
    title: 'Achieve Dream Physique & Balanced Vitality',
    description: '8 hrs sleep, 45–60 min daily exercise, <=2 hrs recreational screen time, and balanced nutrition without restriction.',
    deadline: '2027-12-31',
    milestones: [
      { id: 'm7', title: 'Maintain 30-day 8-hour sleep consistency', completed: false },
      { id: 'm8', title: 'Complete 200+ workout sessions in 2027', completed: false },
    ],
  },
  {
    id: 'goal-spiritual',
    category: 'Spiritual Growth',
    title: 'Bhagavad Gita Wisdom & Daily Mindfulness',
    description: 'Cultivate patience, gratitude, family respect, and inner stillness through daily Gita study and meditation.',
    deadline: '2027-12-31',
    milestones: [
      { id: 'm9', title: 'Read and reflect on all 18 chapters of Bhagavad Gita', completed: false },
      { id: 'm10', title: '100 days of uninterrupted 10-min meditation', completed: false },
    ],
  },
  {
    id: 'goal-hobbies',
    category: 'Hobbies',
    title: 'Badminton, Classical Dance & Vocal Mastery',
    description: 'Keep creativity and joy alive through structured weekly practice.',
    deadline: '2027-12-31',
    milestones: [
      { id: 'm11', title: 'Play Badminton 2x/week', completed: false },
      { id: 'm12', title: 'Complete a full Classical Dance & Vocal repertoire', completed: false },
    ],
  },
  {
    id: 'goal-life',
    category: 'Life Goals',
    title: 'Happiness, Financial Success & Family Pride',
    description: 'Make parents proud, travel, enjoy Marvel & music mindfully, and build a fulfilling 2027.',
    deadline: '2027-12-31',
    milestones: [
      { id: 'm13', title: 'Plan and enjoy a memorable family trip', completed: false },
      { id: 'm14', title: 'Build personal savings & placement readiness', completed: false },
    ],
  },
];

export const DAILY_QUOTES: string[] = [
  'Discipline over excuses. Consistency over motivation. Progress over perfection.',
  'Small daily disciplines compound into extraordinary 2027 transformations.',
  'Respect your time today, and your future self will thank you.',
  'You do not rise to the level of your goals; you fall to the level of your daily systems.',
  'Quiet consistency beats loud intensity every single day.',
  'Every hour protected from distraction is an hour invested in your dream life.',
  'Make your parents proud through your daily actions, not just your intentions.',
];

export function get2027DayInfo(dateStr: string) {
  const start = new Date('2027-01-01T00:00:00Z');
  const current = new Date(`${dateStr}T00:00:00Z`);
  const diffDays = Math.floor((current.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const dayNumber = Math.max(1, Math.min(365, diffDays + 1));
  const daysRemaining = Math.max(0, 365 - dayNumber);
  return { dayNumber, daysRemaining };
}

export function getQuoteForDate(dateStr: string): string {
  const { dayNumber } = get2027DayInfo(dateStr);
  return DAILY_QUOTES[(dayNumber - 1) % DAILY_QUOTES.length];
}

export function evaluateMission(mission: Mission): Mission {
  if (mission.actualValue === null || mission.actualValue === undefined) {
    return { ...mission, status: 'Not Recorded', completionPct: 0 };
  }

  const actual = Number(mission.actualValue);
  const target = mission.targetValue;

  if (mission.isCheckbox) {
    const achieved = actual >= 1;
    return {
      ...mission,
      status: achieved ? 'Achieved' : 'Missed',
      completionPct: achieved ? 100 : 0,
    };
  }

  if (mission.isMaxLimit) {
    if (actual <= target) {
      return { ...mission, status: 'Achieved', completionPct: 100 };
    }
    const excessRatio = (actual - target) / target;
    return {
      ...mission,
      status: 'Exceeded',
      completionPct: Math.max(0, Math.round(100 - excessRatio * 100)),
    };
  }

  // Minimum target
  if (actual >= target) {
    return { ...mission, status: 'Achieved', completionPct: 100 };
  }
  if (actual > 0) {
    return {
      ...mission,
      status: 'Partial',
      completionPct: Math.round((actual / target) * 100),
    };
  }
  return { ...mission, status: 'Missed', completionPct: 0 };
}

export function calculateDayScore(missions: Mission[]): number | null {
  const recorded = missions.filter((m) => m.status !== 'Not Recorded');
  if (recorded.length === 0) return null;
  const total = recorded.reduce((sum, m) => sum + m.completionPct, 0);
  return Math.round(total / recorded.length);
}

export function generateDailyMissions(dateStr: string, settings: UserSettings): Mission[] {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const dow = d.getUTCDay(); // 0 Sun .. 6 Sat

  const cyberTopics = [
    'Linux & Unix Shell Practice',
    'Networking & Packet Analysis',
    'Cyber Security Practical Lab',
    'Python Security Scripting',
    'Java & System Security',
    'Vulnerability & CTF Practice',
    'Weekly Security Revision',
  ];

  const hobbyRotation = [
    'Badminton Practice',
    'Classical Dance Practice',
    'Vocal Practice',
    'Creative Activity / Sketching',
    'Badminton & Footwork',
    'Classical Dance & Rhythm',
    'Vocal & Music Relaxation',
  ];

  const rawMissions: Omit<Mission, 'status' | 'completionPct'>[] = [
    {
      id: `${dateStr}-sleep`,
      title: 'Restorative Sleep',
      category: 'Health & Fitness',
      instructions: 'Prioritize 8 hours of quality sleep for cognitive clarity and recovery.',
      targetValue: settings.sleepTargetHours,
      unit: 'hrs',
      priority: 'High',
      estimatedMinutes: settings.sleepTargetHours * 60,
      suggestedTime: '10:30 PM – 06:30 AM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-screen`,
      title: 'Recreational Screen Time Limit',
      category: 'Health & Fitness',
      instructions: 'Keep non-study recreational screen time strictly under your daily maximum.',
      targetValue: settings.screenTimeMaxHours,
      unit: 'hrs max',
      isMaxLimit: true,
      priority: 'High',
      estimatedMinutes: 0,
      suggestedTime: 'All Day',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-cyber`,
      title: `Cyber Security: ${cyberTopics[dow]}`,
      category: 'Education & Cyber Security',
      instructions: `Focused deep-work session on ${cyberTopics[dow]}. Document key takeaways.`,
      targetValue: settings.cyberSecTargetMinutes,
      unit: 'min',
      priority: 'High',
      estimatedMinutes: settings.cyberSecTargetMinutes,
      suggestedTime: '05:00 PM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-coding`,
      title: 'Coding Practice (Python / Java)',
      category: 'Education & Cyber Security',
      instructions: 'Solve algorithmic problems or build placement project features.',
      targetValue: settings.codingTargetMinutes,
      unit: 'min',
      priority: 'High',
      estimatedMinutes: settings.codingTargetMinutes,
      suggestedTime: '06:15 PM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-exercise`,
      title: 'Exercise & Physique Training',
      category: 'Health & Fitness',
      instructions: '45–60 minutes of strength, cardio, or mobility. Enjoy food mindfully.',
      targetValue: settings.exerciseTargetMinutes,
      unit: 'min',
      priority: 'High',
      estimatedMinutes: settings.exerciseTargetMinutes,
      suggestedTime: '07:00 AM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-water`,
      title: 'Daily Hydration',
      category: 'Health & Fitness',
      instructions: 'Drink water steadily throughout the day.',
      targetValue: settings.waterTargetLitres,
      unit: 'L',
      priority: 'Medium',
      estimatedMinutes: 5,
      suggestedTime: 'All Day',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-gita`,
      title: 'Bhagavad Gita Study',
      category: 'Spiritual Growth',
      instructions: 'Read verses and reflect on patience, duty, and inner calm.',
      targetValue: settings.gitaTargetMinutes,
      unit: 'min',
      priority: 'Medium',
      estimatedMinutes: settings.gitaTargetMinutes,
      suggestedTime: '06:45 AM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-meditation`,
      title: 'Meditation & Gratitude',
      category: 'Spiritual Growth',
      instructions: '10 minutes of stillness, breathwork, and gratitude.',
      targetValue: settings.meditationTargetMinutes,
      unit: 'min',
      priority: 'Medium',
      estimatedMinutes: settings.meditationTargetMinutes,
      suggestedTime: '09:30 PM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-hobby`,
      title: `Hobby: ${hobbyRotation[dow]}`,
      category: 'Hobbies',
      instructions: `Dedicated joyful practice for ${hobbyRotation[dow]}.`,
      targetValue: settings.hobbyTargetMinutes,
      unit: 'min',
      priority: 'Low',
      estimatedMinutes: settings.hobbyTargetMinutes,
      suggestedTime: '08:00 PM',
      actualValue: null,
      notes: '',
    },
    {
      id: `${dateStr}-reflection`,
      title: 'Night Reflection & Review',
      category: 'Personal Development',
      instructions: 'Record actuals, review promises, and write your nightly journal.',
      targetValue: 1,
      unit: 'done',
      isCheckbox: true,
      priority: 'High',
      estimatedMinutes: 5,
      suggestedTime: '09:45 PM',
      actualValue: null,
      notes: '',
    },
  ];

  return rawMissions.map((m) => evaluateMission({ ...m, status: 'Not Recorded', completionPct: 0 }));
}

export const DEFAULT_QUICK_COUNTERS: QuickCounters = {
  btechMinutes: 0,
  cyberMinutes: 0,
  codingMinutes: 0,
  skillMinutes: 0,
  exerciseMinutes: 0,
  waterGlasses: 0,
  gitaShlokas: 0,
  prayerDone: false,
  meditationMinutes: 0,
  spiritualLearningDone: false,
  danceMinutes: 0,
  shuttleMinutes: 0,
  disciplineDone: false,
  dailyPromiseDone: false,
};

export const DEFAULT_SLEEP_SESSION: SleepSession = {
  bedtimeIso: null,
  wakeupIso: null,
  durationMinutes: null,
  isSleeping: false,
};

export function getLocalTodayDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDurationMinutes(totalMins: number): string {
  const h = Math.floor(totalMins / 60);
  const m = Math.round(totalMins % 60);
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h 0m`;
  return `${h}h ${m}m`;
}

export function createEmptyDayRecord(
  dateStr: string,
  settings: UserSettings,
  promisesList: string[]
): DayRecord {
  const promises: Record<string, boolean> = {};
  promisesList.forEach((p) => {
    promises[p] = false;
  });
  const journal: JournalEntry = {
    notes: '',
    mood: 'Focused',
    energy: 7,
    successes: '',
    mistakes: '',
    missedReasons: '',
    gratitude: '',
    tomorrowImprovements: '',
  };
  return {
    date: dateStr,
    missions: generateDailyMissions(dateStr, settings),
    score: null,
    isGraceDay: false,
    promises,
    promiseNotes: '',
    journal,
    coachFeedback: null,
    sleep: { ...DEFAULT_SLEEP_SESSION },
    quickCounters: { ...DEFAULT_QUICK_COUNTERS },
  };
}

export function generateCoachAnalysis(day: DayRecord): CoachAnalysis {
  const recorded = day.missions.filter((m) => m.status !== 'Not Recorded');
  const achieved = recorded.filter((m) => m.status === 'Achieved');
  const partial = recorded.filter((m) => m.status === 'Partial');
  const missed = recorded.filter((m) => m.status === 'Missed');
  const exceeded = recorded.filter((m) => m.status === 'Exceeded');

  if (day.isGraceDay) {
    return {
      summary: `Grace Day recorded${day.graceReason ? `: ${day.graceReason}` : ''}. Rest and recovery are part of sustainable discipline.`,
      didWell: ['Honored your recovery needs without guilt.'],
      mistakes: [],
      missedTargets: [],
      exceededLimits: [],
      suggestions: ['Ease back into your core habits tomorrow starting with sleep and hydration.'],
      tomorrowPlan: ['Resume standard targets at a steady pace.'],
      generatedAt: new Date().toISOString(),
    };
  }

  if (recorded.length === 0) {
    return {
      summary: 'No missions have been recorded for this date yet. Log your actual results to receive an honest, data-backed coaching review.',
      didWell: [],
      mistakes: [],
      missedTargets: [],
      exceededLimits: [],
      suggestions: ['Start by recording your sleep, exercise, and study hours.'],
      tomorrowPlan: ['Complete your morning mission briefing and log progress by evening.'],
      generatedAt: new Date().toISOString(),
    };
  }

  const didWell = achieved.map((m) => `${m.title}: ${m.actualValue} ${m.unit} (Target met)`);
  const missedTargets = [...missed, ...partial].map((m) => {
    const short = Math.max(0, Number((m.targetValue - (m.actualValue ?? 0)).toFixed(1)));
    return `${m.title}: ${m.actualValue ?? 0}/${m.targetValue} ${m.unit} (${short} ${m.unit} short)`;
  });
  const exceededLimits = exceeded.map((m) => {
    const over = Number(((m.actualValue ?? 0) - m.targetValue).toFixed(1));
    return `${m.title}: ${m.actualValue} ${m.unit} (${over} ${m.unit} exceeded)`;
  });

  const mistakes: string[] = [];
  if (exceededLimits.length > 0) {
    mistakes.push('Allowed recreational limits to cross your boundary.');
  }
  if (missed.length > 0) {
    mistakes.push(`Left ${missed.length} core mission(s) completely unstarted.`);
  }
  if (day.journal.missedReasons.trim()) {
    mistakes.push(`Recorded reason: "${day.journal.missedReasons.trim()}"`);
  }

  const suggestions: string[] = [];
  const tomorrowPlan: string[] = [];

  if (exceeded.some((m) => m.id.includes('screen'))) {
    suggestions.push('Use app timers or place your phone in another room during study blocks.');
    tomorrowPlan.push('Enforce a strict 2-hour recreational screen cap.');
  }
  if (missedTargets.some((t) => t.includes('Sleep'))) {
    suggestions.push('Begin your wind-down routine 30 minutes earlier tonight.');
    tomorrowPlan.push('Prioritize an earlier bedtime to hit 8 hours of sleep.');
  }
  if (missedTargets.some((t) => t.includes('Cyber Security') || t.includes('Coding'))) {
    suggestions.push('Schedule your hardest technical block right after college or morning exercise.');
    tomorrowPlan.push('Complete a 20-minute revision sprint before starting new topics.');
  }
  if (suggestions.length === 0) {
    suggestions.push('Maintain this exact rhythm. Consistency is compounding in your favor.');
    tomorrowPlan.push('Repeat today’s execution and protect your evening reflection.');
  }

  const score = calculateDayScore(day.missions) ?? 0;
  const summary = `Daily Score: ${score}/100. You achieved ${achieved.length} of ${recorded.length} recorded missions${
    exceededLimits.length ? ` and exceeded ${exceededLimits.length} limit(s)` : ''
  }.`;

  return {
    summary,
    didWell,
    mistakes,
    missedTargets,
    exceededLimits,
    suggestions,
    tomorrowPlan,
    generatedAt: new Date().toISOString(),
  };
}

export function generateRecoveryTasksForDay(day: DayRecord): RecoveryTask[] {
  if (day.isGraceDay) return [];
  const tasks: RecoveryTask[] = [];
  day.missions.forEach((m) => {
    if (m.status === 'Missed' || m.status === 'Exceeded') {
      let title = `Complete short 15-min catch-up for ${m.title}`;
      if (m.id.includes('screen')) {
        title = 'Set a distraction-control plan (app limits + phone away during study)';
      } else if (m.id.includes('meditation')) {
        title = 'Complete a 5-minute mindfulness reset session';
      } else if (m.id.includes('cyber') || m.id.includes('coding')) {
        title = `20-minute focused revision session for ${m.title}`;
      } else if (m.id.includes('sleep')) {
        title = 'Set a 10:15 PM wind-down alarm for tonight';
      }
      tasks.push({
        id: `rec-${day.date}-${m.id}`,
        date: day.date,
        title,
        reason: m.status === 'Exceeded' ? 'Limit exceeded' : 'Target missed',
        relatedMissionTitle: m.title,
        completed: false,
      });
    }
  });
  return tasks;
}

export function computeAchievements(
  days: Record<string, DayRecord>,
  streak: number,
  bestStreak: number,
  settings: UserSettings
): AchievementItem[] {
  const allDays = Object.values(days);
  const completedDays = allDays.filter((d) => d.score !== null && d.score >= 50).length;
  const maxStreak = Math.max(streak, bestStreak);

  const waterDays = allDays.filter((d) => {
    const ml = d.quickCounters?.waterMl ?? (d.quickCounters?.waterGlasses ?? 0) * 250;
    return ml >= settings.waterTargetLitres * 1000;
  }).length;

  const totalStudyMins = allDays.reduce((sum, d) => {
    const qc = d.quickCounters;
    if (!qc) return sum;
    return sum + qc.btechMinutes + qc.cyberMinutes + qc.codingMinutes + qc.skillMinutes;
  }, 0);

  const totalFitnessMins = allDays.reduce((sum, d) => sum + (d.quickCounters?.exerciseMinutes ?? 0), 0);

  return [
    {
      id: 'first-day',
      title: 'First Day Completed',
      subtitle: 'Complete your first day with 50%+ score',
      unlocked: completedDays >= 1,
      progress: Math.min(100, completedDays * 100),
      currentLabel: `${completedDays}/1 day`,
    },
    {
      id: 'streak-7',
      title: '7-Day Streak',
      subtitle: 'Maintain consistency for 7 straight days',
      unlocked: maxStreak >= 7,
      progress: Math.min(100, Math.round((maxStreak / 7) * 100)),
      currentLabel: `${maxStreak}/7 days`,
    },
    {
      id: 'streak-30',
      title: '30-Day Streak',
      subtitle: 'Unbreakable 30-day discipline',
      unlocked: maxStreak >= 30,
      progress: Math.min(100, Math.round((maxStreak / 30) * 100)),
      currentLabel: `${maxStreak}/30 days`,
    },
    {
      id: 'water-goal',
      title: 'Water Goal Completed',
      subtitle: 'Hit your daily hydration target',
      unlocked: waterDays >= 1,
      progress: Math.min(100, waterDays * 100),
      currentLabel: `${waterDays} day(s)`,
    },
    {
      id: 'study-milestone',
      title: 'Study Milestone (10h)',
      subtitle: 'Log 10 hours of focused study',
      unlocked: totalStudyMins >= 600,
      progress: Math.min(100, Math.round((totalStudyMins / 600) * 100)),
      currentLabel: `${(totalStudyMins / 60).toFixed(1)}/10 hrs`,
    },
    {
      id: 'fitness-milestone',
      title: 'Fitness Milestone (5h)',
      subtitle: 'Log 5 hours of exercise & workouts',
      unlocked: totalFitnessMins >= 300,
      progress: Math.min(100, Math.round((totalFitnessMins / 300) * 100)),
      currentLabel: `${(totalFitnessMins / 60).toFixed(1)}/5 hrs`,
    },
    {
      id: 'monthly-transformation',
      title: 'Monthly Transformation',
      subtitle: 'Complete 30 days in 2027',
      unlocked: completedDays >= 30,
      progress: Math.min(100, Math.round((completedDays / 30) * 100)),
      currentLabel: `${completedDays}/30 days`,
    },
  ];
}
