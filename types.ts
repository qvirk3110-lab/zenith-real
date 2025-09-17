
export interface User {
  id: string;
  name: string;
  email: string;
}

export enum TaskStatus {
  Pending = 'Pending',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Overdue = 'Overdue',
}

export enum TaskPriority {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  startTime: string; // ISO string
  endTime: string;   // ISO string
  durationMinutes: number;
  category: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export type AppMode = 'Clock' | 'Duration';

export type Theme = 'Dark' | 'Light' | 'Gradient'; // Simplified

export interface Settings {
  mode: AppMode;
  theme: Theme;
  show24HourTime: boolean;
}

export const DEFAULT_CATEGORIES = [
    { name: 'Work', color: 'bg-blue-500' },
    { name: 'Study', color: 'bg-yellow-500' },
    { name: 'Rest', color: 'bg-green-500' },
    { name: 'Gaming', color: 'bg-purple-500' },
    { name: 'Exercise', color: 'bg-red-500' },
    { name: 'Free Time', color: 'bg-gray-500' },
    { name: 'Sleeping', color: 'bg-indigo-800' },
];
