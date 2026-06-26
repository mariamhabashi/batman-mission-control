import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Task, Priority } from '../types';

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Return RAM to Shady', completed: false, priority: 'high', createdAt: new Date().toISOString(), order: 0 },
  { id: '2', title: 'Fix keyboard', completed: false, priority: 'medium', createdAt: new Date().toISOString(), order: 1 },
  { id: '3', title: 'Check my RAM situation', completed: false, priority: 'high', createdAt: new Date().toISOString(), order: 2 },
  { id: '4', title: 'Either sell it or exchange it', completed: false, priority: 'medium', createdAt: new Date().toISOString(), order: 3 },
  { id: '5', title: 'Go back to the gym', completed: false, priority: 'low', createdAt: new Date().toISOString(), order: 4 },
  { id: '6', title: 'Build projects before Cursor subscription expires', completed: false, priority: 'high', createdAt: new Date().toISOString(), order: 5 },
  { id: '7', title: 'Filter photos', completed: false, priority: 'low', createdAt: new Date().toISOString(), order: 6 },
  { id: '8', title: 'Post on Facebook and Instagram', completed: false, priority: 'medium', createdAt: new Date().toISOString(), order: 7 },
];

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('batman-tasks', INITIAL_TASKS);

  const addTask = useCallback((title: string, priority: Priority, dueDate?: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
      order: tasks.length,
    };
    setTasks(prev => [...prev, newTask]);
  }, [tasks.length, setTasks]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, [setTasks]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, [setTasks]);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [setTasks]);

  const reorderTasks = useCallback((newTasks: Task[]) => {
    setTasks(newTasks.map((t, i) => ({ ...t, order: i })));
  }, [setTasks]);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.completed));
  }, [setTasks]);

  const exportTasks = useCallback(() => {
    const data = JSON.stringify(tasks, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `batman-missions-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [tasks]);

  const importTasks = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string) as Task[];
        setTasks(imported);
      } catch {
        alert('Invalid mission file. Gotham demands valid JSON.');
      }
    };
    reader.readAsText(file);
  }, [setTasks]);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    remaining: tasks.filter(t => !t.completed).length,
    percentage: tasks.length === 0 ? 0 : Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100),
  };

  return { tasks, addTask, updateTask, deleteTask, toggleTask, reorderTasks, clearCompleted, exportTasks, importTasks, stats };
}
