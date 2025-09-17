import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Task, TaskPriority } from '../types';

interface GamificationState {
  level: number;
  xp: number;
  streak: number;
  lastCompletedDate: string | null;
}

interface GamificationContextType extends GamificationState {
  awardXpForTask: (task: Task) => void;
  xpForNextLevel: number;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

const INITIAL_STATE: GamificationState = {
  level: 1,
  xp: 0,
  streak: 0,
  lastCompletedDate: null,
};

const getXpForPriority = (priority: TaskPriority): number => {
    switch (priority) {
        case TaskPriority.High: return 20;
        case TaskPriority.Medium: return 10;
        case TaskPriority.Low: return 5;
        default: return 10;
    }
}

export const GamificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [gamificationState, setGamificationState] = useLocalStorage<GamificationState>('gamification_state', INITIAL_STATE);

    const xpForNextLevel = gamificationState.level * 100;

    const awardXpForTask = (task: Task) => {
        const xpGained = getXpForPriority(task.priority);
        
        setGamificationState(prevState => {
            let { level, xp, streak, lastCompletedDate } = { ...prevState };
            
            // Update XP and Level
            xp += xpGained;
            if (xp >= level * 100) {
                level += 1;
                xp = 0; // Reset XP for new level
            }
            
            // Update Streak
            const today = new Date().toISOString().split('T')[0];
            if (lastCompletedDate !== today) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const yesterdayStr = yesterday.toISOString().split('T')[0];
                
                if (lastCompletedDate === yesterdayStr) {
                    streak += 1; // Continue streak
                } else {
                    streak = 1; // Reset streak
                }
                lastCompletedDate = today;
            }
            
            return { level, xp, streak, lastCompletedDate };
        });
    };

    return (
        <GamificationContext.Provider value={{ ...gamificationState, awardXpForTask, xpForNextLevel }}>
            {children}
        </GamificationContext.Provider>
    );
};

export const useGamification = () => {
    const context = useContext(GamificationContext);
    if (context === undefined) {
        throw new Error('useGamification must be used within a GamificationProvider');
    }
    return context;
};