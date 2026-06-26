import React from 'react';
import { BatmanLogo } from './BatmanLogo';

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export const Header: React.FC<HeaderProps> = ({ darkMode, onToggleDark }) => {
  return (
    <header className="relative z-10 pt-10 pb-8 text-center px-4">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="p-4 rounded-full border border-batman-yellow/20 bg-batman-card/60 shadow-batman animate-glow-pulse">
          <BatmanLogo size={48} className="text-batman-yellow" />
        </div>
      </div>

      {/* Title */}
      <div className="relative inline-block mb-3">
        <h1
          className="text-4xl md:text-6xl font-bold tracking-tight text-white"
          style={{ fontFamily: 'Oswald, Georgia, serif', letterSpacing: '-0.02em' }}
        >
          Here to save the city
          <span className="block text-batman-yellow">and all days</span>
        </h1>
        {/* Subtle glow under title */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-batman-yellow/40 to-transparent" />
      </div>

      <p className="text-batman-gray text-sm md:text-base tracking-wide max-w-md mx-auto mb-6">
        Every mission completed brings Gotham one step closer to safety.
      </p>

      {/* Dark mode toggle */}
      <div className="absolute top-6 right-6">
        <button
          onClick={onToggleDark}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-batman-border bg-batman-card hover:border-batman-yellow/30 transition-all duration-300 text-batman-gray hover:text-batman-yellow text-xs tracking-widest uppercase"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '☀ Day' : '🌙 Night'}
        </button>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="absolute top-6 left-6">
        <div className="text-batman-border text-xs tracking-widest hidden md:block">
          <span className="text-batman-gray/40">⌨ </span>
          <span className="text-batman-gray/30">Enter to add · Esc to cancel · Dbl-click to edit</span>
        </div>
      </div>
    </header>
  );
};
