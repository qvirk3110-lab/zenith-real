import React, { useState } from 'react';
import TimelineView from '../components/tasks/TimelineView';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';
import { useTasks } from '../hooks/useTasks';
import { useSettings } from '../hooks/useSettings';
import { Task } from '../types';
import DailyProgressWidget from '../components/dashboard/DailyProgressWidget';
import UpcomingTasksWidget from '../components/dashboard/UpcomingTasksWidget';
import DigitalClock from '../components/dashboard/DigitalClock';
import DaySummaryWidget from '../components/dashboard/DaySummaryWidget';

type View = 'Timeline' | 'List';

interface DashboardHomePageProps {
    onStartPomodoro: (taskId: string) => void;
}

const DashboardHomePage: React.FC<DashboardHomePageProps> = ({ onStartPomodoro }) => {
    const [view, setView] = useState<View>('List');
    const [isTaskFormOpen, setTaskFormOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined);
    const { tasks } = useTasks();
    const { settings } = useSettings();

    const handleEditTask = (task: Task) => {
        setTaskToEdit(task);
        setTaskFormOpen(true);
    };

    const handleCloseForm = () => {
        setTaskToEdit(undefined);
        setTaskFormOpen(false);
    };

    const handleAddTaskClick = () => {
        setTaskToEdit(undefined);
        setTaskFormOpen(true);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <TaskForm isOpen={isTaskFormOpen} onClose={handleCloseForm} taskToEdit={taskToEdit} />
            
            {/* Mode-specific Header Widget */}
            <div className="mb-6">
                {settings.mode === 'Clock' ? <DigitalClock /> : <DaySummaryWidget />}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                <DailyProgressWidget />
                <div className="xl:col-span-2">
                    <UpcomingTasksWidget onStartPomodoro={onStartPomodoro} />
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
                <div className="flex items-center gap-2 bg-gray-800 p-1 rounded-lg self-start">
                    <button onClick={() => setView('List')} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'List' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>List</button>
                    <button onClick={() => setView('Timeline')} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'Timeline' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>Timeline</button>
                </div>
                 <button onClick={handleAddTaskClick} className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors self-start sm:self-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    <span>Add Task</span>
                </button>
            </div>

            <div>
                {view === 'Timeline' ? (
                    <TimelineView tasks={tasks} />
                ) : (
                    <TaskList tasks={tasks} onEditTask={handleEditTask} />
                )}
            </div>
        </div>
    );
};

export default DashboardHomePage;