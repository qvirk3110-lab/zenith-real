import React from 'react';
import { Task, TaskStatus, DEFAULT_CATEGORIES } from '../../types';
import { useTasks } from '../../hooks/useTasks';
import { useSettings } from '../../hooks/useSettings';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onComplete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onComplete }) => {
    const { deleteTask } = useTasks();
    const { settings } = useSettings();
    const category = DEFAULT_CATEGORIES.find(c => c.name === task.category);
    const categoryColorClass = category ? category.color.replace('bg-', 'border-') : 'border-gray-500';
    const isCompleted = task.status === TaskStatus.Completed;
    
    const formatTime = (isoString: string) => {
        return new Date(isoString).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: !settings.show24HourTime 
        });
    }

    return (
        <div className={`bg-gray-800 p-3 rounded-lg border-l-4 ${categoryColorClass} flex items-center justify-between transition-all hover:bg-gray-700/50 ${isCompleted ? 'opacity-50' : ''}`}>
            <div className="flex items-center gap-3 flex-1">
                 <button 
                    onClick={() => onComplete(task.id)} 
                    title={isCompleted ? "Mark as Incomplete" : "Mark as Complete"}
                    className={`w-6 h-6 rounded-full border-2 flex-shrink-0 ${isCompleted ? 'bg-green-500 border-green-400' : 'border-gray-500 hover:border-green-400'}`}
                >
                   {isCompleted && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto my-auto text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                </button>
                <div className="flex-1">
                    <p className={`font-semibold text-white ${isCompleted ? 'line-through' : ''}`}>{task.title}</p>
                    <p className="text-sm text-gray-400">
                        {formatTime(task.startTime)} - {formatTime(task.endTime)}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-1">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    task.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                    task.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'
                }`}>
                    {task.priority}
                </span>
                <button onClick={() => onEdit(task)} title="Edit Task" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                </button>
                <button onClick={() => deleteTask(task.id)} title="Delete Task" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                </button>
            </div>
        </div>
    );
};

export default TaskItem;