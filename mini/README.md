# Coffee Brew Timer

A responsive React and Redux application for starting timed coffee brews and keeping a journal of completed cups.

## Features

- Method presets: Espresso, French Press, and AeroPress
- Start, pause, and reset controls
- SVG circular countdown progress
- Optional Web Audio completion chime
- Light and dark themes
- Editable barista name
- Persistent brew history
- Responsive sidebar and mobile navigation

## Folder Structure

```text
mini/
├── public/                 # Optional static assets
├── src/
│   ├── app/
│   │   └── store.js        # Redux state, brew presets, and persistence
│   ├── components/
│   │   ├── BrewCard.jsx    # Brew-method selection card
│   │   ├── Header.jsx      # Barista profile and global controls
│   │   ├── Navigation.jsx  # Application navigation
│   │   └── Timer.jsx       # Countdown, progress, and completion logic
│   ├── pages/
│   │   ├── Dashboard.jsx   # Brew-method dashboard
│   │   └── History.jsx     # Brew history and deletion controls
│   ├── App.jsx             # Routes and page layout
│   ├── main.jsx            # React application entry point
│   └── styles.css          # Theme and responsive styles
├── dist/                   # Generated production output
├── index.html
├── package.json
└── vite.config.js
```

## Main Functions

- **Method selection:** `selectMethod` updates the chosen brew and timer duration.
- **Timer controls:** `startTimer`, `pauseTimer`, and `resetTimer` control execution.
- **Countdown:** `tick` decrements remaining time once per second.
- **Completion:** `Timer` records a completed brew and optionally plays `playChime()`.
- **Time formatting:** `formatTime(seconds)` formats durations as `MM:SS`.
- **Theme and sound:** `toggleTheme` and `toggleSound` update interface preferences.
- **History:** `addBrewToHistory`, `deleteBrew`, and `clearHistory` manage saved entries.
- **Persistence:** Brew history is loaded from and saved to `localStorage` under `coffee_history`.

## Visual Theme

The interface uses an espresso-and-crema palette with warm cream backgrounds, coffee-brown navigation and timer panels, caramel accents, and matching light/dark theme tokens.

## Getting Started

Requirements:

- Node.js
- npm

```bash
npm install
npm run dev
```

Vite starts the app on port `3000` as configured in `vite.config.js`.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
```
