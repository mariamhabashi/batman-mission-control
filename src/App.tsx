import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { useTasks } from './hooks/useTasks';
import { useLocalStorage } from './hooks/useLocalStorage';
import { FilterType } from './types';
import { Header } from './components/Header';
import { Stats } from './components/Stats';
import { AddTaskForm } from './components/AddTaskForm';
import { Toolbar } from './components/Toolbar';
import { TaskList } from './components/TaskList';
import { FloatingBat } from './components/BatmanLogo';
import { GothamSkyline } from './components/GothamSkyline';

const batConfetti = () => {
  const count = 200;
  const defaults = { origin: { y: 0.7 }, colors: ['#f5c518', '#ffffff', '#c9a014', '#1a1a2e'] };
  const fire = (particleRatio: number, opts: object) =>
    confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
};

function App() {
  const [darkMode, setDarkMode] = useLocalStorage('batman-dark-mode', true);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [prevPercentage, setPrevPercentage] = useState(0);

  const {
    tasks, addTask, updateTask, deleteTask, toggleTask,
    reorderTasks, clearCompleted, exportTasks, importTasks, stats,
  } = useTasks();

  // Confetti when 100% complete
  useEffect(() => {
    if (stats.percentage === 100 && prevPercentage < 100 && stats.total > 0) {
      setTimeout(batConfetti, 300);
    }
    setPrevPercentage(stats.percentage);
  }, [stats.percentage, stats.total]); // eslint-disable-line

  // Dark mode class on root
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.body.style.backgroundColor = darkMode ? '#0a0a0f' : '#f0f0f5';
  }, [darkMode]);

  // Keyboard shortcuts
  const handleKeyboard = useCallback((e: KeyboardEvent) => {
    // Alt+A: focus add input (handled via auto-focus in form)
    if (e.altKey && e.key === '1') setFilter('all');
    if (e.altKey && e.key === '2') setFilter('active');
    if (e.altKey && e.key === '3') setFilter('completed');
    if (e.altKey && e.key === 'e') exportTasks();
    if (e.altKey && e.key === 'd') setDarkMode((d: boolean) => !d);
  }, [exportTasks, setDarkMode]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [handleKeyboard]);

  const lightBg = 'bg-gray-100';
  const darkBg = 'bg-batman-black';

  return (
    <div className={`min-h-screen relative ${darkMode ? darkBg : lightBg} transition-colors duration-500`}>
      <GothamSkyline />

      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-24">
        <Header darkMode={darkMode} onToggleDark={() => setDarkMode((d: boolean) => !d)} />

        <main className="space-y-4">
          {/* Stats */}
          <Stats
            total={stats.total}
            completed={stats.completed}
            remaining={stats.remaining}
            percentage={stats.percentage}
          />

          {/* Add task */}
          <AddTaskForm onAdd={addTask} />

          {/* Toolbar */}
          <Toolbar
            filter={filter}
            setFilter={setFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onClearCompleted={clearCompleted}
            onExport={exportTasks}
            onImport={importTasks}
            completedCount={stats.completed}
          />

          {/* Mission list */}
          <TaskList
            tasks={tasks}
            filter={filter}
            searchQuery={searchQuery}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
            onReorder={reorderTasks}
          />

          {/* Footer hint */}
          {tasks.length > 0 && (
            <p className="text-center text-batman-gray/30 text-xs tracking-widest pt-4">
              Alt+1/2/3 filter · Alt+E export · Alt+D toggle dark · drag to reorder
            </p>
          )}
        </main>
      </div>

      <FloatingBat />
    </div>
  );
}

export default App;
