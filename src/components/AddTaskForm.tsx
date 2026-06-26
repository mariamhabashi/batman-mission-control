import React, { useState } from 'react';
import { Priority } from '../types';

interface AddTaskFormProps {
  onAdd: (title: string, priority: Priority, dueDate?: string) => void;
}

const priorityConfig: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'LOW', color: 'text-green-400 border-green-400/40 hover:border-green-400' },
  { value: 'medium', label: 'MED', color: 'text-orange-400 border-orange-400/40 hover:border-orange-400' },
  { value: 'high', label: 'HIGH', color: 'text-red-400 border-red-400/40 hover:border-red-400' },
];

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd(title.trim(), priority, dueDate || undefined);
    setTitle('');
    setDueDate('');
    setPriority('medium');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === 'Escape') {
      setExpanded(false);
      setTitle('');
    }
  };

  return (
    <div className="bg-batman-card border border-batman-border rounded-xl overflow-hidden transition-all duration-300 shadow-card hover:border-batman-yellow/20">
      <div className="p-4">
        <div className="flex gap-3 items-center">
          <div className="text-batman-yellow opacity-50 text-lg">+</div>
          <input
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); if (e.target.value) setExpanded(true); }}
            onFocus={() => setExpanded(true)}
            onKeyDown={handleKeyDown}
            placeholder="New mission for Gotham..."
            className="flex-1 bg-transparent text-batman-light placeholder-batman-gray/50 outline-none text-sm tracking-wide"
          />
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="bg-batman-yellow text-batman-black px-4 py-2 rounded-lg text-xs font-bold tracking-widest uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-batman-yellow-dark transition-all duration-200 hover:shadow-batman"
          >
            Deploy
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-batman-border px-4 py-3 flex flex-wrap gap-3 items-center animate-slide-in">
          <div className="flex gap-2">
            {priorityConfig.map(({ value, label, color }) => (
              <button
                key={value}
                onClick={() => setPriority(value)}
                className={`px-3 py-1 rounded-lg border text-xs font-bold tracking-widest transition-all duration-200 ${color} ${
                  priority === value ? 'opacity-100 bg-white/5' : 'opacity-40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-batman-gray text-xs">Due:</span>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-batman-dark border border-batman-border rounded-lg px-3 py-1 text-batman-light text-xs outline-none focus:border-batman-yellow/50 transition-colors"
            />
          </div>
        </div>
      )}
    </div>
  );
};
