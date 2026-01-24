export interface User {
  uid: string;
  email: string;
  displayName: string;
  university?: string;
  level: number;
  xp: number;
  points: number;
  createdAt: Date;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'challenge';
  xpReward: number;
  pointsReward: number;
  status: 'active' | 'completed' | 'locked';
  progress: number;
  target: number;
  category: 'sleep' | 'workout' | 'activity' | 'general';
  deadline?: Date;
}

export interface SleepLog {
  id: string;
  userId: string;
  date: Date;
  bedTime: Date;
  wakeTime: Date;
  duration: number;
  quality: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export interface Workout {
  id: string;
  userId: string;
  date: Date;
  type: string;
  duration: number;
  intensity: 'low' | 'medium' | 'high';
  exercises: Exercise[];
  caloriesBurned?: number;
  notes?: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  duration?: number;
  weight?: number;
}

export interface ActivityLog {
  id: string;
  userId: string;
  date: Date;
  type: string;
  description: string;
  points: number;
  xp: number;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  category: 'discount' | 'badge' | 'perk';
  icon: string;
  available: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress: number;
  target: number;
}
