import React, { useMemo } from 'react';
import { useTasks } from '../../hooks/useTasks';

const DaySummaryWidget: React.FC = () => {
    const { tasks } = useTasks();

    const scheduledMinutes = useMemo(() => {
        return tasks.reduce((total, task) => total + task.durationMinutes, 0);
    }, [tasks]);

    const totalMinutesInDay = 24 * 60;
    const scheduledPercentage = (scheduledMinutes / totalMinutesInDay) * 100;
    const freeMinutes = totalMinutesInDay - scheduledMinutes;
    const freeHours = Math.floor(freeMinutes / 60);
    const freeMins = freeMinutes % 60;

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="font-bold text-lg text-white mb-3">Day Summary</h3>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-300">Scheduled Time</span>
                <span className="font-semibold text-white">{Math.floor(scheduledMinutes / 60)}h {scheduledMinutes % 60}m</span>
            </div>
             <div className="w-full bg-gray-700 rounded-full h-2.5 mb-2">
                <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${scheduledPercentage}%` }}></div>
            </div>
            <p className="text-xs text-gray-400 text-right">You have <span className="font-bold text-green-400">{freeHours}h {freeMins}m</span> of free time today.</p>
        </div>
    );
};

export default DaySummaryWidget;