import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task, Priority } from '../types';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

const priorityColors: Record<Priority, { dot: string; badge: string; border: string }> = {
  low: { dot: 'bg-green-400', badge: 'text-green-400 bg-green-400/10', border: 'border-l-green-400' },
  medium: { dot: 'bg-orange-400', badge: 'text-orange-400 bg-orange-400/10', border: 'border-l-orange-400' },
  high: { dot: 'bg-red-400', badge: 'text-red-400 bg-red-400/10', border: 'border-l-red-400' },
};

const GOTHAM_MESSAGES = [
  "Gotham breathes easier. ⚡",
  "The Dark Knight approves.",
  "Another threat neutralized.",
  "Gotham's guardians never rest.",
  "Mission accomplished, vigilante.",
  "The night grows safer.",
  "Even Bruce Wayne couldn't do it better.",
];

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete, onUpdate }) => {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [showMessage, setShowMessage] = useState('');

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 999 : 'auto',
  };

  const pColors = priorityColors[task.priority];

  const handleToggle = () => {
    onToggle(task.id);
    if (!task.completed) {
      const msg = GOTHAM_MESSAGES[Math.floor(Math.random() * GOTHAM_MESSAGES.length)];
      setShowMessage(msg);
      setTimeout(() => setShowMessage(''), 2500);
    }
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, { title: editTitle.trim() });
    }
    setEditing(false);
  };

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style as React.CSSProperties}
      className={`group relative bg-batman-card border border-batman-border rounded-xl overflow-hidden transition-all duration-300
        hover:shadow-card-hover hover:border-batman-yellow/20
        border-l-2 ${pColors.border}
        ${task.completed ? 'opacity-60' : ''}
        ${isDragging ? 'shadow-batman-lg scale-105' : ''}
      `}
    >
      {showMessage && (
        <div className="absolute top-0 left-0 right-0 bg-batman-yellow/10 border-b border-batman-yellow/20 px-4 py-1.5 text-batman-yellow text-xs text-center animate-slide-in tracking-wide z-10">
          {showMessage}
        </div>
      )}

      <div className="flex items-start gap-3 p-4">
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-batman-border hover:text-batman-gray transition-colors mt-0.5 touch-none select-none"
          title="Drag to reorder"
        >
          <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor">
            <circle cx="4" cy="3" r="1.5" /><circle cx="8" cy="3" r="1.5" />
            <circle cx="4" cy="8" r="1.5" /><circle cx="8" cy="8" r="1.5" />
            <circle cx="4" cy="13" r="1.5" /><circle cx="8" cy="13" r="1.5" />
          </svg>
        </div>

        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-300
            ${task.completed
              ? 'bg-batman-yellow border-batman-yellow text-batman-black'
              : 'border-batman-border hover:border-batman-yellow/60 hover:bg-batman-yellow/5'
            }`}
        >
          {task.completed && (
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor">
              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {editing ? (
            <input
              autoFocus
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSave();
                if (e.key === 'Escape') { setEditTitle(task.title); setEditing(false); }
              }}
              className="w-full bg-batman-dark border border-batman-yellow/40 rounded-lg px-3 py-1.5 text-batman-light text-sm outline-none"
            />
          ) : (
            <p
              className={`text-sm leading-relaxed cursor-pointer transition-colors
                ${task.completed ? 'line-through text-batman-gray' : 'text-batman-light hover:text-white'}
              `}
              onDoubleClick={() => setEditing(true)}
            >
              {task.title}
            </p>
          )}

          {/* Meta */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold tracking-widest uppercase ${pColors.badge}`}>
              {task.priority}
            </span>
            {task.dueDate && (
              <span className={`text-xs ${isOverdue ? 'text-red-400' : 'text-batman-gray'}`}>
                {isOverdue ? '⚠ ' : '📅 '}{new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => setEditing(true)}
            className="p-1.5 rounded-lg text-batman-gray hover:text-batman-yellow hover:bg-batman-yellow/10 transition-all duration-200"
            title="Edit (double-click task to edit)"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11.5 1.5l3 3L5 14l-3.5.5.5-3.5L11.5 1.5z" stroke="currentColor" strokeWidth="1" fill="none" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg text-batman-gray hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
            title="Delete mission"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 4h10M5 4V2h6v2M6 7v5M10 7v5M4 4l1 9h6l1-9" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
