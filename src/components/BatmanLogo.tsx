import React from 'react';

interface BatmanLogoProps {
  className?: string;
  size?: number;
}

export const BatmanLogo: React.FC<BatmanLogoProps> = ({ className = '', size = 40 }) => (
  <svg
    width={size}
    height={size * 0.6}
    viewBox="0 0 100 60"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M50 5 C35 5, 20 15, 10 25 C5 30, 2 35, 0 40 C8 38, 14 34, 18 30 C16 36, 15 42, 16 48 C20 44, 24 40, 28 38 C28 42, 29 46, 32 50 C36 44, 40 40, 44 38 C46 42, 48 48, 50 55 C52 48, 54 42, 56 38 C60 40, 64 44, 68 50 C71 46, 72 42, 72 38 C76 40, 80 44, 84 48 C85 42, 84 36, 82 30 C86 34, 92 38, 100 40 C98 35, 95 30, 90 25 C80 15, 65 5, 50 5Z" />
  </svg>
);

export const FloatingBat: React.FC = () => (
  <div className="fixed bottom-8 right-8 z-50 animate-float cursor-pointer group">
    <div className="relative">
      <div className="absolute inset-0 animate-glow-pulse rounded-full" />
      <div className="bg-batman-card border border-batman-yellow/30 rounded-full p-4 shadow-batman-lg group-hover:shadow-batman transition-all duration-300 group-hover:scale-110">
        <BatmanLogo size={32} className="text-batman-yellow" />
      </div>
    </div>
  </div>
);
