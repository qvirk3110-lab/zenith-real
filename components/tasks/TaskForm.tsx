import React, { useState, useEffect } from 'react';
import Modal from '../core/Modal';
import { useSettings } from '../../hooks/useSettings';
import { useTasks } from '../../hooks/useTasks';
import { Task, TaskPriority, TaskStatus, DEFAULT_CATEGORIES } from '../../types';

interface TaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task;
}

const TaskForm: React.FC<TaskFormProps> = ({ isOpen, onClose, taskToEdit }) => {
  const { settings } = useSettings();
  const { addTask, addDurationTask, updateTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [duration, setDuration] = useState(30);
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0].name);
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.Medium);

  const formatToTimeInput = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setStartTime(formatToTimeInput(new Date(taskToEdit.startTime)));
      setEndTime(formatToTimeInput(new Date(taskToEdit.endTime)));
      setDuration(taskToEdit.durationMinutes);
      setCategory(taskToEdit.category);
      setPriority(taskToEdit.priority);
    } else {
        // Reset form for new task
        setTitle('');
        setDescription('');
        setStartTime('09:00');
        setEndTime('09:30');
        setDuration(30);
        setCategory(DEFAULT_CATEGORIES[0].name);
        setPriority(TaskPriority.Medium);
    }
  }, [taskToEdit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (settings.mode === 'Duration' && !taskToEdit) {
      addDurationTask({
        title,
        description,
        durationMinutes: duration,
        category,
        priority,
        status: TaskStatus.Pending,
      });
      onClose();
      return;
    }

    const today = new Date();
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const fullStartTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), startHour, startMinute);
    
    let fullEndTime;

    if (settings.mode === 'Clock' || taskToEdit) {
      const [endHour, endMinute] = endTime.split(':').map(Number);
      fullEndTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), endHour, endMinute);
      if (fullEndTime <= fullStartTime) {
          fullEndTime.setDate(fullEndTime.getDate() + 1);
      }
    } else { // Duration mode for a task that had start time (old logic, fallback)
      fullEndTime = new Date(fullStartTime.getTime() + duration * 60000);
    }
    
    const durationMinutes = Math.round((fullEndTime.getTime() - fullStartTime.getTime()) / 60000);

    const taskData = {
      title,
      description,
      startTime: fullStartTime.toISOString(),
      endTime: fullEndTime.toISOString(),
      durationMinutes,
      category,
      priority,
      status: taskToEdit ? taskToEdit.status : TaskStatus.Pending,
    };
    
    if (taskToEdit) {
      updateTask({ ...taskData, id: taskToEdit.id });
    } else {
      addTask(taskData as Omit<Task, 'id'>);
    }
    onClose();
  };
  
  const isDurationMode = settings.mode === 'Duration' && !taskToEdit;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={taskToEdit ? 'Edit Task' : 'Add New Task'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300">Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="input-style" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="input-style" rows={3}></textarea>
        </div>
        
        {isDurationMode ? (
            <div>
                <label className="block text-sm font-medium text-gray-300">Duration (minutes)</label>
                <input type="number" step="5" min="5" value={duration} onChange={e => setDuration(parseInt(e.target.value))} required className="input-style" />
            </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300">Start Time</label>
              <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required className="input-style" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">End Time</label>
              <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required className="input-style" />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-300">Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="input-style">
                    {DEFAULT_CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-300">Priority</label>
                <select value={priority} onChange={e => setPriority(e.target.value as TaskPriority)} className="input-style">
                    {Object.values(TaskPriority).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-semibold bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">{taskToEdit ? 'Save Changes' : 'Add Task'}</button>
        </div>
      </form>
      <style>{`.input-style { width: 100%; padding: 8px 12px; margin-top: 4px; color: hsl(var(--foreground)); background-color: hsl(var(--secondary)); border: 1px solid hsl(var(--border)); border-radius: 6px; outline: none; transition: border-color 0.2s; } .input-style:focus { border-color: #6366F1; }`}</style>
    </Modal>
  );
};

export default TaskForm;