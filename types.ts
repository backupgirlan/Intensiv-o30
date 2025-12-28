
export enum WorkoutLocation {
  HOME = 'HOME',
  GYM = 'GYM'
}

export enum PlanType {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM'
}

export enum UserClass {
  D = 'D',
  C = 'C',
  B = 'B',
  A = 'A'
}

export enum AthleteRank {
  RECRUTA = 'RECRUTA',
  INICIANTE = 'INICIANTE',
  BRONZE = 'BRONZE',
  PRATA = 'PRATA',
  OURO = 'OURO',
  LENDARIO = 'LENDARIO'
}

export interface CardioStats {
  totalSessions: number;
  totalMinutes: number;
  totalKm: number;
  athleteRank: AthleteRank;
  unlockedMilestones: number[];
  lastCardioDate: string | null;
}

export interface DailyTasks {
  fasting: boolean;
  workout: boolean;
  diet: boolean;
}

export interface DayHistoryRecord {
  fasting: boolean;
  workout: boolean;
  diet: boolean;
  cardio: boolean;
  completed: boolean;
  date: string;
}

export interface FastingConfig {
  startTime: string; // Formato "HH:mm"
  duration: number; // Padrão 16
  enabled: boolean;
}

export interface UserProfile {
  name: string;
  email?: string;
  plan: PlanType;
  trainingType: WorkoutLocation;
  currentDay: number;
  streak: number;
  bestStreak: number;
  class: UserClass;
  lastCompletedDate: string | null;
  lastCheckDate: string | null;
  weeklyPerfectDays: number;
  completedDays: number;
  failures: number;
  elite: boolean;
  weight: number;
  targetWeight: number;
  dailyWaterIntake: number;
  waterTarget?: number; // Meta personalizada definida pelo usuário
  tasksToday: DailyTasks;
  fastingStartTime: string | null;
  fastingConfig: FastingConfig;
  waterNotificationsEnabled?: boolean;
  waterMotivationEnabled?: boolean;
  cardioStats: CardioStats;
  history: Record<number, DayHistoryRecord>;
}

export interface RankingUser {
  id: string;
  name: string;
  class: UserClass;
  streak: number;
  completedDays: number;
  elite: boolean;
}

export interface WorkoutAction {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  videoUrl?: string;
  tips?: string;
}

export interface Meal {
  type: string;
  description: string;
  items: string[];
}

export interface DayData {
  day: number;
  objective: string;
  workout: WorkoutAction[];
  diet: Meal[];
  waterTarget: number;
  checklist: string[];
}
