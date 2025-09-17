import React from 'react';
import { useTasks } from '../../hooks/useTasks';
import { TaskStatus } from '../../types';
import { motion } from 'framer-motion';

const DailyProgressWidget: React.FC = () => {
    const { tasks } = useTasks();
    
    const today = new Date().toISOString().slice(0, 10);
    const todayTasks = tasks.filter(t => t.startTime.startsWith(today));

    const totalTasks = todayTasks.length;
    const completedTasks = todayTasks.filter(t => t.status === TaskStatus.Completed).length;
    const progress = totalTasks > 0 ? (completedTasks / totalTasks) : 0;
    
    const circumference = 30 * 2 * Math.PI;

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex items-center gap-4">
            <div className="relative flex-shrink-0">
                <svg className="w-20 h-20 transform -rotate-90">
                    <circle 
                        className="text-gray-700"
                        strokeWidth="5" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="30" 
                        cx="40" 
                        cy="40" 
                    />
                    <motion.circle
                        className="text-indigo-500"
                        strokeWidth="5"
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="30"
                        cx="40"
                        cy="40"
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: circumference - progress * circumference }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                </svg>
                 <span className="absolute inset-0 flex items-center justify-center text-xl font-bold">{Math.round(progress * 100)}%</span>
            </div>
            <div>
                <h3 className="font-bold text-lg text-white">Today's Progress</h3>
                <p className="text-sm text-gray-400">{completedTasks} of {totalTasks} tasks completed</p>
            </div>
        </div>
    );
};

export default DailyProgressWidget;
