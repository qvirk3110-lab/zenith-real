import React, { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { Task } from '../types';

type Filter = 'today' | 'week' | 'all';

const HistoryPage: React.FC = () => {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState<Filter>('all');

    const completedTasks = useMemo(() => {
        return tasks
            .filter(t => t.status === 'Completed')
            .sort((a,b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime());
    }, [tasks]);
    
    const filteredTasks = useMemo(() => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());

        switch(filter) {
            case 'today':
                return completedTasks.filter(t => new Date(t.endTime) >= today);
            case 'week':
                return completedTasks.filter(t => new Date(t.endTime) >= weekStart);
            case 'all':
            default:
                return completedTasks;
        }
    }, [completedTasks, filter]);

    const FilterButton: React.FC<{
        label: string;
        value: Filter;
        current: Filter;
        onClick: (f: Filter) => void;
    }> = ({label, value, current, onClick}) => (
         <button 
            onClick={() => onClick(value)} 
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${current === value ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
            {label}
        </button>
    );

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold mb-6">Completed Tasks</h1>
            
            <div className="flex items-center gap-2 mb-6 bg-gray-800 p-2 rounded-lg">
                <FilterButton label="Today" value="today" current={filter} onClick={setFilter} />
                <FilterButton label="This Week" value="week" current={filter} onClick={setFilter} />
                <FilterButton label="All Time" value="all" current={filter} onClick={setFilter} />
            </div>

            <div className="space-y-4">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <div key={task.id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-white">{task.title}</p>
                                <p className="text-sm text-gray-400">
                                    Completed on {new Date(task.endTime).toLocaleDateString()}
                                </p>
                            </div>
                            <span className="text-sm font-medium text-green-400">
                                +{task.priority === 'High' ? 20 : task.priority === 'Medium' ? 10 : 5} XP
                            </span>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10 bg-gray-800 rounded-lg">
                        <p className="text-gray-400">No completed tasks for this period.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HistoryPage;