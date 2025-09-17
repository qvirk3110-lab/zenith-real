import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Task, TaskPriority, TaskStatus, DEFAULT_CATEGORIES } from '../types';
import { useGamification } from './useGamification';

interface TasksContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => Task;
  addDurationTask: (taskData: Omit<Task, 'id' | 'startTime' | 'endTime'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  completeTask: (taskId: string) => void;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

const now = new Date();
const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

const defaultTasks: Task[] = [
    {
        id: '1',
        title: 'Sleeping',
        description: 'Default sleep block',
        startTime: new Date(startOfDay.getTime() + 0 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(startOfDay.getTime() + 7 * 60 * 60 * 1000).toISOString(),
        durationMinutes: 420,
        category: 'Sleeping',
        priority: TaskPriority.Medium,
        status: TaskStatus.Pending,
    },
    {
        id: 'free-1',
        title: 'Free Time',
        description: 'Morning free time',
        startTime: new Date(startOfDay.getTime() + 7 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(startOfDay.getTime() + 9 * 60 * 60 * 1000).toISOString(),
        durationMinutes: 120,
        category: 'Free Time',
        priority: TaskPriority.Low,
        status: TaskStatus.Pending,
    },
    {
        id: '2',
        title: 'School/Work Time',
        description: 'Default work block',
        startTime: new Date(startOfDay.getTime() + 9 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(startOfDay.getTime() + 17 * 60 * 60 * 1000).toISOString(),
        durationMinutes: 480,
        category: 'Work',
        priority: TaskPriority.High,
        status: TaskStatus.Pending,
    },
     {
        id: 'free-2',
        title: 'Free Time',
        description: 'Evening free time',
        startTime: new Date(startOfDay.getTime() + 17 * 60 * 60 * 1000).toISOString(),
        endTime: endOfDay.toISOString(),
        durationMinutes: (24 - 17) * 60,
        category: 'Free Time',
        priority: TaskPriority.Low,
        status: TaskStatus.Pending,
    },
];

export const TasksProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', defaultTasks);
  const { awardXpForTask } = useGamification();

  const addTask = (task: Omit<Task, 'id'>): Task => {
    const newTask = { ...task, id: Date.now().toString() };
    setTasks(prevTasks => [...prevTasks, newTask]);
    return newTask;
  };

  const addDurationTask = (taskData: Omit<Task, 'id' | 'startTime' | 'endTime'>) => {
    const sortedTasks = [...tasks].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
    
    const today = new Date();
    // Start searching from 7 AM for a more realistic auto-schedule start
    let searchTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 0, 0);

    let newStartTime: Date | null = null;

    for (const task of sortedTasks) {
        const taskStart = new Date(task.startTime);
        const taskEnd = new Date(task.endTime);
        
        // Ensure searchTime doesn't fall within an existing task
        if (searchTime < taskEnd) {
            searchTime = taskEnd;
        }

        const gapMillis = taskStart.getTime() - searchTime.getTime();
        if (gapMillis >= taskData.durationMinutes * 60000) {
            newStartTime = searchTime;
            break;
        }
        searchTime = taskEnd;
    }
    
    // If no gap was found, schedule it at the end of the last task
    if (!newStartTime) {
        newStartTime = searchTime;
    }

    const newEndTime = new Date(newStartTime.getTime() + taskData.durationMinutes * 60000);
    const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        startTime: newStartTime.toISOString(),
        endTime: newEndTime.toISOString(),
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(prevTasks => prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  const completeTask = (taskId: string) => {
    let completedTask: Task | undefined;
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === taskId && task.status !== TaskStatus.Completed) {
          completedTask = { ...task, status: TaskStatus.Completed };
          return completedTask;
        }
        return task;
      })
    );

    if (completedTask) {
      awardXpForTask(completedTask);
    }
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, addDurationTask, updateTask, deleteTask, completeTask }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};