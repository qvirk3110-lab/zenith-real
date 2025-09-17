import React from 'react';
import { Task } from '../../types';
import TaskItem from './TaskItem';
import { useTasks } from '../../hooks/useTasks';

interface TaskListProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEditTask }) => {
  const { completeTask } = useTasks();
  const sortedTasks = [...tasks].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  
  const pendingTasks = sortedTasks.filter(t => t.status !== 'Completed');
  const completedTasks = sortedTasks.filter(t => t.status === 'Completed');

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-3 px-1">To Do</h3>
        <div className="space-y-3">
          {pendingTasks.length > 0 ? (
            pendingTasks.map(task => <TaskItem key={task.id} task={task} onEdit={onEditTask} onComplete={completeTask} />)
          ) : (
            <div className="text-center py-8 bg-gray-800/50 rounded-lg">
              <p className="text-gray-400">No pending tasks. Great job!</p>
            </div>
          )}
        </div>
      </div>
       <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-3 px-1">Completed</h3>
         <div className="space-y-3">
          {completedTasks.length > 0 ? (
            completedTasks.map(task => <TaskItem key={task.id} task={task} onEdit={onEditTask} onComplete={completeTask} />)
          ) : (
            <div className="text-center py-8 bg-gray-800/50 rounded-lg">
              <p className="text-gray-400">No tasks completed yet today.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;