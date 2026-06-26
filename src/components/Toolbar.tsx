import React, { useRef } from 'react';
import { FilterType } from '../types';

interface ToolbarProps {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onClearCompleted: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
  completedCount: number;
}

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

export const Toolbar: React.FC<ToolbarProps> = ({
  filter, setFilter, searchQuery, setSearchQuery,
  onClearCompleted, onExport, onImport, completedCount,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-batman-gray text-sm">🔍</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search missions..."
          className="w-full bg-batman-card border border-batman-border rounded-xl pl-9 pr-4 py-3 text-batman-light placeholder-batman-gray/40 text-sm outline-none focus:border-batman-yellow/40 transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-batman-gray hover:text-batman-light text-sm"
          >
            ✕
          </button>
        )}
      </div>

      {/* Filters + Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Filter tabs */}
        <div className="flex bg-batman-card border border-batman-border rounded-xl p-1 gap-1">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-widest uppercase transition-all duration-200
                ${filter === value
                  ? 'bg-batman-yellow text-batman-black shadow-batman'
                  : 'text-batman-gray hover:text-batman-light'
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {completedCount > 0 && (
            <button
              onClick={onClearCompleted}
              className="text-batman-gray hover:text-red-400 text-xs tracking-widest uppercase transition-colors px-3 py-2 rounded-lg hover:bg-red-400/10"
            >
              Clear Done ({completedCount})
            </button>
          )}
          <button
            onClick={onExport}
            className="text-batman-gray hover:text-batman-yellow text-xs tracking-widest uppercase transition-colors px-3 py-2 rounded-lg hover:bg-batman-yellow/10"
            title="Export missions to JSON"
          >
            Export
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="text-batman-gray hover:text-batman-yellow text-xs tracking-widest uppercase transition-colors px-3 py-2 rounded-lg hover:bg-batman-yellow/10"
            title="Import missions from JSON"
          >
            Import
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) onImport(f); e.target.value = ''; }}
          />
        </div>
      </div>
    </div>
  );
};
