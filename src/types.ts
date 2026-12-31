export type ThemeMode = 'sunset-dream' | 'midnight-galaxy' | 'elegant-light';

export type NavPage =
  | 'home'
  | 'dashboard'
  | 'missions'
  | 'water'
  | 'sleep'
  | 'fitness'
  | 'education'
  | 'goals'
  | 'promises'
  | 'achievements'
  | 'motivation'
  | 'calendar'
  | 'coach'
  | 'analytics'
  | 'journal'
  | 'settings';

export type MissionCategory =
  | 'Education & Cyber Security'
  | 'Health & Fitness'
  | 'Promises to Myself'
  | 'Personal Development'
  | 'Spiritual Growth'
  | 'Hobbies'
  | 'Entertainment'
  | 'Life Goals';

export type MissionStatus = 'Achieved' | 'Partial' | 'Missed' | 'Exceeded' | 'Not Recorded';

export interface Mission {
  id: string;
  title: string;
  category: MissionCategory;
  instructions: string;
  targetValue: number;
  unit: string;
  isMaxLimit?: boolean;
  isCheckbox?: boolean;
  priority: 'High' | 'Medium' | 'Low';
  estimatedMinutes: number;
  suggestedTime: string;
  actualValue: number | null;
  notes: string;
  status: MissionStatus;
  completionPct: number;
}

export interface RecoveryTask {
  id: string;
  date: string;
  title: string;
  reason: string;
  relatedMissionTitle: string;
  completed: boolean;
}

export interface JournalEntry {
  notes: string;
  mood: 'Energized' | 'Calm' | 'Focused' | 'Tired' | 'Stressed' | 'Grateful';
  energy: number; // 1-10
  successes: string;
  mistakes: string;
  missedReasons: string;
  gratitude: string;
  tomorrowImprovements: string;
}

export interface CoachAnalysis {
  summary: string;
  didWell: string[];
  mistakes: string[];
  missedTargets: string[];
  exceededLimits: string[];
  suggestions: string[];
  tomorrowPlan: string[];
  generatedAt: string;
}

export interface SleepSession {
  bedtimeIso: string | null;
  wakeupIso: string | null;
  durationMinutes: number | null;
  isSleeping: boolean;
}

export interface ActiveTimers {
  workoutStartIso: string | null;
  workoutPausedMs?: number;
  meditationStartIso: string | null;
  studyStartIso?: string | null;
  studyPausedMs?: number;
  studySubject?: 'btechMinutes' | 'cyberMinutes' | 'codingMinutes' | 'skillMinutes';
}

export interface QuickCounters {
  btechMinutes: number;
  cyberMinutes: number;
  codingMinutes: number;
  skillMinutes: number;
  exerciseMinutes: number;
  waterGlasses: number;
  waterMl?: number;
  gitaShlokas: number;
  prayerDone: boolean;
  meditationMinutes: number;
  spiritualLearningDone: boolean;
  danceMinutes: number;
  shuttleMinutes: number;
  disciplineDone: boolean;
  dailyPromiseDone: boolean;
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  missions: Mission[];
  score: number | null; // null if nothing recorded
  isGraceDay: boolean;
  graceReason?: string;
  promises: Record<string, boolean>;
  promiseNotes: string;
  journal: JournalEntry;
  coachFeedback: CoachAnalysis | null;
  sleep?: SleepSession;
  quickCounters?: QuickCounters;
}

export interface AppState {
  theme: ThemeMode;
  selectedDate: string;
  lastActiveLocalDate?: string;
  bestStreak?: number;
  activeTimers?: ActiveTimers;
  settings: UserSettings;
  days: Record<string, DayRecord>;
  goals: GoalItem[];
  recoveryTasks: RecoveryTask[];
  customPromises: string[];
  onboarded: boolean;
}

export interface GoalMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface GoalItem {
  id: string;
  category: MissionCategory;
  title: string;
  description: string;
  deadline: string;
  milestones: GoalMilestone[];
}

export interface UserSettings {
  name: string;
  availableHoursPerDay: number;
  collegeSchedule: string;
  waterTargetLitres: number;
  sleepTargetHours: number;
  screenTimeMaxHours: number;
  exerciseTargetMinutes: number;
  cyberSecTargetMinutes: number;
  codingTargetMinutes: number;
  gitaTargetMinutes: number;
  meditationTargetMinutes: number;
  hobbyTargetMinutes: number;
  reminders: {
    morningBriefing: string;
    afternoonCheck: string;
    eveningAlert: string;
    nightlyReview: string;
    browserNotifications: boolean;
  };
  aiApiKey?: string;
  animationsEnabled?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  unlocked: boolean;
  progress: number; // 0-100
  currentLabel: string;
}



