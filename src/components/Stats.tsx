import React from 'react';

interface StatsProps {
  total: number;
  completed: number;
  remaining: number;
  percentage: number;
}

export const Stats: React.FC<StatsProps> = ({ total, completed, remaining, percentage }) => {
  const stats = [
    { label: 'Total Missions', value: total, icon: '⚡', color: 'text-batman-yellow' },
    { label: 'Completed', value: completed, icon: '✓', color: 'text-green-400' },
    { label: 'Remaining', value: remaining, icon: '◎', color: 'text-orange-400' },
    { label: 'Success Rate', value: `${percentage}%`, icon: '▲', color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(({ label, value, icon, color }) => (
          <div
            key={label}
            className="bg-batman-card border border-batman-border rounded-xl p-4 shadow-card hover:shadow-card-hover hover:border-batman-yellow/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-2xl font-bold font-display ${color} group-hover:scale-110 transition-transform duration-300`}>
                {value}
              </span>
              <span className={`text-lg ${color} opacity-60`}>{icon}</span>
            </div>
            <p className="text-batman-gray text-xs uppercase tracking-widest">{label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="bg-batman-card border border-batman-border rounded-xl p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-batman-light text-sm font-medium tracking-wide">MISSION PROGRESS</span>
          <span className="text-batman-yellow font-bold text-sm">{percentage}%</span>
        </div>
        <div className="h-2 bg-batman-border rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-batman-yellow-dark to-batman-yellow rounded-full transition-all duration-700 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {percentage === 100 && (
          <p className="text-batman-yellow text-xs mt-2 text-center animate-fade-in tracking-widest">
            ⚡ GOTHAM IS SAFE — ALL MISSIONS COMPLETE ⚡
          </p>
        )}
      </div>
    </div>
  );
};
