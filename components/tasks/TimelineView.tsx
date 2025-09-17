
import React from 'react';
import { Task, DEFAULT_CATEGORIES } from '../../types';

interface TimelineViewProps {
  tasks: Task[];
}

const TimelineView: React.FC<TimelineViewProps> = ({ tasks }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getTaskStyle = (task: Task) => {
    const startTime = new Date(task.startTime);
    const endTime = new Date(task.endTime);

    const startHour = startTime.getHours() + startTime.getMinutes() / 60;
    const endHour = endTime.getHours() + endTime.getMinutes() / 60;

    const top = (startHour / 24) * 100;
    const height = ((endHour - startHour) / 24) * 100;
    
    const category = DEFAULT_CATEGORIES.find(c => c.name === task.category);
    const color = category ? category.color : 'bg-gray-500';

    return {
      top: `${top}%`,
      height: `${height}%`,
      backgroundColor: color, // Direct style for dynamic colors
    };
  };

  const getCategoryColor = (categoryName: string) => {
      return DEFAULT_CATEGORIES.find(c => c.name === categoryName)?.color || 'bg-gray-500';
  }

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
      <div className="relative h-[1200px]"> {/* Fixed height for 24 hours view */}
        {hours.map(hour => (
          <div key={hour} className="flex items-center h-[50px] border-b border-gray-700">
            <span className="text-xs text-gray-400 w-12 text-right pr-2">
              {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
            </span>
            <div className="flex-1 h-full"></div>
          </div>
        ))}

        {tasks.map(task => {
           const startTime = new Date(task.startTime);
           const startHour = startTime.getHours() + startTime.getMinutes() / 60;
           const top = (startHour / 24) * 100 * (1200 / 50) / 24 ;
           const durationInHours = task.durationMinutes / 60;
           const height = durationInHours * 50; // 50px per hour

          return (
            <div
              key={task.id}
              className={`absolute left-12 right-0 p-2 rounded-lg text-white opacity-90 overflow-hidden ${getCategoryColor(task.category)}`}
              style={{ top: `${startHour*50}px`, height: `${height}px` }}
            >
              <p className="font-bold text-sm truncate">{task.title}</p>
              <p className="text-xs opacity-80 truncate">{task.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineView;
