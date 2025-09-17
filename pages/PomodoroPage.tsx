import React, { useState, useEffect, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { Task, TaskStatus } from '../types';

interface PomodoroPageProps {
  initialTaskId?: string | null;
}

const PomodoroPage: React.FC<PomodoroPageProps> = ({ initialTaskId }) => {
  const { tasks, updateTask } = useTasks();
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(initialTaskId || null);

  const pendingTasks = useMemo(() => tasks.filter(t => t.status === TaskStatus.Pending || t.status === TaskStatus.InProgress), [tasks]);

  useEffect(() => {
    if (initialTaskId) {
      setSelectedTaskId(initialTaskId);
    }
  }, [initialTaskId]);


  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(t => t - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
      alert(`${mode === 'work' ? 'Work' : 'Break'} session complete!`);
      const newMode = mode === 'work' ? 'break' : 'work';
      setMode(newMode);
      setTime(newMode === 'work' ? 25 * 60 : 5 * 60);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time, mode]);

  const handleStartPause = () => {
    if (selectedTaskId && !isActive) {
        const task = tasks.find(t => t.id === selectedTaskId);
        if (task && task.status === TaskStatus.Pending) {
            updateTask({ ...task, status: TaskStatus.InProgress });
        }
    }
    setIsActive(!isActive);
  };
  
  const handleReset = () => {
    setIsActive(false);
    setMode('work');
    setTime(25*60);
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8 text-center">
      <h1 className="text-4xl font-bold mb-8">Pomodoro Timer</h1>

      <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 mb-8">
        <div className="flex justify-center gap-2 mb-6">
            <button onClick={() => { setMode('work'); setTime(25*60); setIsActive(false);}} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'work' ? 'bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600'}`}>Work</button>
            <button onClick={() => { setMode('break'); setTime(5*60); setIsActive(false);}} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'break' ? 'bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}>Break</button>
        </div>
        <div className="text-8xl font-bold tracking-tighter mb-6">
            {formatTime(time)}
        </div>
        <div className="flex justify-center gap-4">
            <button onClick={handleStartPause} className="px-10 py-3 text-lg font-semibold bg-green-600 rounded-lg hover:bg-green-700 transition-colors w-32">
                {isActive ? 'Pause' : 'Start'}
            </button>
             <button onClick={handleReset} className="px-10 py-3 text-lg font-semibold bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors w-32">
                Reset
            </button>
        </div>
      </div>

      <div>
        <label htmlFor="task-select" className="block text-sm font-medium text-gray-300 mb-2">Focus on a task:</label>
        <select
          id="task-select"
          value={selectedTaskId || ''}
          onChange={(e) => setSelectedTaskId(e.target.value)}
          disabled={isActive}
          className="w-full px-3 py-2 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="" disabled>Select a task</option>
          {pendingTasks.map(task => (
            <option key={task.id} value={task.id}>{task.title}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default PomodoroPage;