/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        batman: {
          black: '#0a0a0f',
          dark: '#111118',
          card: '#16161f',
          border: '#2a2a3a',
          yellow: '#f5c518',
          'yellow-dark': '#c9a014',
          'yellow-glow': '#f5c51833',
          charcoal: '#1e1e2e',
          gray: '#8888aa',
          light: '#ccccdd',
        }
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'serif'],
        mono: ['Courier New', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'bat-spin': 'batSpin 0.5s ease-out',
        'progress-fill': 'progressFill 1s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 10px #f5c51844' },
          '50%': { boxShadow: '0 0 30px #f5c51888, 0 0 60px #f5c51833' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        batSpin: {
          '0%': { transform: 'scale(1.3) rotate(-5deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        progressFill: {
          '0%': { width: '0%' },
        },
      },
      boxShadow: {
        'batman': '0 0 20px rgba(245, 197, 24, 0.15)',
        'batman-lg': '0 0 40px rgba(245, 197, 24, 0.25)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(245,197,24,0.1)',
      },
    },
  },
  plugins: [],
};
