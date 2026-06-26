import React from 'react';

const WINDOW_X_OFFSETS = [80, 100, 160, 230, 250, 400, 480, 500, 660, 680, 830, 850, 990, 1010, 1160, 1180, 1340];

// Pre-compute stable random opacities outside component to avoid re-render issues
const windowOpacities: Record<string, string> = {};
WINDOW_X_OFFSETS.forEach((x, bi) => {
  [0, 1, 2, 3].forEach((row) => {
    [0, 1, 2].forEach((col) => {
      windowOpacities[`w-${bi}-${row}-${col}`] = Math.random() > 0.5 ? '0.6' : '0.1';
    });
  });
});

export const GothamSkyline: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    {/* Moon glow */}
    <div
      className="absolute top-8 right-16 w-32 h-32 rounded-full opacity-10"
      style={{ background: 'radial-gradient(circle, #f5c518 0%, transparent 70%)' }}
    />
    {/* Bat signal */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 opacity-5"
      style={{ background: 'conic-gradient(from 90deg, transparent 30%, #f5c518 45%, transparent 60%)' }}
    />
    {/* Skyline */}
    <svg
      className="absolute bottom-0 left-0 w-full opacity-20"
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      fill="#1a1a2e"
    >
      {/* Buildings */}
      <rect x="0" y="180" width="60" height="120" />
      <rect x="10" y="140" width="40" height="40" />
      <rect x="20" y="120" width="20" height="20" />

      <rect x="70" y="160" width="80" height="140" />
      <rect x="80" y="130" width="60" height="30" />
      <rect x="90" y="110" width="40" height="20" />
      <rect x="105" y="95" width="10" height="15" />

      <rect x="160" y="200" width="50" height="100" />
      <rect x="165" y="180" width="40" height="20" />

      <rect x="220" y="150" width="90" height="150" />
      <rect x="230" y="110" width="70" height="40" />
      <rect x="240" y="80" width="50" height="30" />
      <rect x="258" y="60" width="14" height="20" />

      <rect x="320" y="190" width="60" height="110" />
      <rect x="325" y="170" width="50" height="20" />

      <rect x="390" y="160" width="70" height="140" />
      <rect x="400" y="130" width="50" height="30" />
      <rect x="415" y="100" width="20" height="30" />

      <rect x="470" y="140" width="100" height="160" />
      <rect x="480" y="100" width="80" height="40" />
      <rect x="490" y="70" width="60" height="30" />
      <rect x="515" y="50" width="10" height="20" />

      <rect x="580" y="180" width="55" height="120" />
      <rect x="585" y="155" width="45" height="25" />

      <rect x="645" y="145" width="85" height="155" />
      <rect x="655" y="115" width="65" height="30" />
      <rect x="665" y="90" width="45" height="25" />
      <rect x="682" y="70" width="11" height="20" />

      <rect x="740" y="170" width="65" height="130" />
      <rect x="748" y="145" width="50" height="25" />

      <rect x="815" y="155" width="95" height="145" />
      <rect x="825" y="115" width="75" height="40" />
      <rect x="840" y="85" width="45" height="30" />
      <rect x="856" y="65" width="13" height="20" />

      <rect x="920" y="185" width="50" height="115" />
      <rect x="925" y="165" width="40" height="20" />

      <rect x="980" y="150" width="80" height="150" />
      <rect x="990" y="120" width="60" height="30" />
      <rect x="1005" y="95" width="30" height="25" />

      <rect x="1070" y="175" width="70" height="125" />
      <rect x="1078" y="150" width="54" height="25" />

      <rect x="1150" y="140" width="100" height="160" />
      <rect x="1160" y="100" width="80" height="40" />
      <rect x="1170" y="70" width="60" height="30" />
      <rect x="1193" y="50" width="14" height="20" />

      <rect x="1260" y="180" width="60" height="120" />
      <rect x="1265" y="160" width="50" height="20" />

      <rect x="1330" y="165" width="75" height="135" />
      <rect x="1340" y="135" width="55" height="30" />
      <rect x="1355" y="110" width="25" height="25" />

      <rect x="1415" y="185" width="25" height="115" />

      {/* Ground */}
      <rect x="0" y="295" width="1440" height="10" />

      {/* Windows */}
      {WINDOW_X_OFFSETS.flatMap((x, bi) =>
        [0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`w-${bi}-${row}-${col}`}
              x={x + col * 12}
              y={140 + row * 18}
              width="7"
              height="10"
              fill="#f5c518"
              opacity={windowOpacities[`w-${bi}-${row}-${col}`]}
            />
          ))
        )
      )}
    </svg>

    {/* Subtle vignette */}
    <div
      className="absolute inset-0"
      style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #0a0a0f 100%)' }}
    />
  </div>
);
