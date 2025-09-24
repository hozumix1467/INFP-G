export interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'personal' | 'creative' | 'relationships' | 'career' | 'health';
  priority: 'low' | 'medium' | 'high';
  deadline: string;
  isCompleted: boolean;
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  dueDate: string;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  estimatedMinutes: number;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: 'very-low' | 'low' | 'neutral' | 'good' | 'excellent';
  energy: number; // 1-10
  motivation: number; // 1-10
  notes: string;
}

export interface INFPWeakness {
  id: string;
  title: string;
  description: string;
  category: 'procrastination' | 'perfectionism' | 'structure' | 'motivation' | 'boundaries';
  tips: string[];
  exercises: string[];
}

export interface Reflection {
  id: string;
  date: string;
  prompt: string;
  response: string;
  insights: string[];
  goalId?: string;
}