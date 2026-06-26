# 🦇 Batman Mission Control 

A premium Batman-themed productivity dashboard built with React, TypeScript, and TailwindCSS.

## Features

- **Todo Management**: Add, edit, delete, complete tasks
- **Drag & Drop**: Reorder missions via drag and drop
- **Filters**: All / Active / Completed
- **Search**: Real-time mission search
- **Priority Levels**: Low / Medium / High with color coding
- **Due Dates**: With overdue indicators
- **Statistics**: Total, completed, remaining, % progress
- **Progress Bar**: Visual completion tracking
- **Confetti**: Celebration when all missions complete
- **LocalStorage**: Persists across page refreshes
- **Export/Import**: JSON backup & restore
- **Dark/Light Toggle**: Batman dark mode default
- **Keyboard Shortcuts**: Alt+1/2/3 (filters), Alt+E (export), Alt+D (dark toggle)
- **Gotham Skyline**: Animated cinematic background

## Tech Stack

- React 18 + TypeScript
- TailwindCSS 3
- @dnd-kit (drag and drop)
- canvas-confetti

## Local Development

```bash
npm install
npm start
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo at vercel.com
3. Framework preset: **Create React App**
4. Deploy — zero config needed

Or via CLI:
```bash
npm install -g vercel
vercel
```

## Build

```bash
npm run build
```

Output in `/build` — ready for any static host.
