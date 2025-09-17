import React from 'react';
import { useTasks } from '../../hooks/useTasks';
import { useSettings } from '../../hooks/useSettings';
import { TaskStatus, DEFAULT_CATEGORIES } from '../../types';

interface UpcomingTasksWidgetProps {
    onStartPomodoro: (taskId: string) => void;
}

const UpcomingTasksWidget: React.FC<UpcomingTasksWidgetProps> = ({ onStartPomodoro }) => {
    const { tasks } = useTasks();
    const { settings } = useSettings();

    const upcomingTasks = tasks
        .filter(t => t.status === TaskStatus.Pending && new Date(t.startTime) > new Date())
        .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
        .slice(0, 3);
    
    const formatTime = (isoString: string) => {
        return new Date(isoString).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: !settings.show24HourTime 
        });
    }

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full">
            <h3 className="font-bold text-lg text-white mb-3">Upcoming</h3>
            <div className="space-y-3">
                {upcomingTasks.length > 0 ? (
                    upcomingTasks.map(task => {
                        const category = DEFAULT_CATEGORIES.find(c => c.name === task.category);
                        const categoryColor = category?.color || 'bg-gray-500';

                        return (
                            <div key={task.id} className="group flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className={`w-1.5 h-10 rounded-full ${categoryColor}`}></div>
                                    <div>
                                        <p className="font-medium text-white truncate">{task.title}</p>
                                        <p className="text-sm text-gray-400">{formatTime(task.startTime)}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => onStartPomodoro(task.id)}
                                    title="Start Pomodoro for this task"
                                    className="opacity-0 group-hover:opacity-100 transition-opacity bg-green-600/50 hover:bg-green-600 text-white p-2 rounded-full"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        )
                    })
                ) : (
                    <p className="text-sm text-gray-400 pt-2">No upcoming tasks. You're all clear!</p>
                )}
            </div>
        </div>
    );
};

export default UpcomingTasksWidget;
