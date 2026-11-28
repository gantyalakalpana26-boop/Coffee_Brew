# Coffee Brew Timer

A responsive coffee-brewing timer built with React and Redux. It provides preset brew methods, a countdown with progress ring, sound notifications, light/dark themes, editable barista names, and persistent brew history.

## Features

- Choose between Espresso, French Press, and AeroPress methods.
- Start, pause, and reset a brew countdown.
- View live elapsed progress in a circular progress indicator.
- Play a completion chime; sound can be enabled or disabled.
- Switch between light and dark themes.
- Edit the barista name shown in the interface.
- Automatically save completed brews in browser `localStorage`.
- View, delete, or clear individual brew-history entries.
- Use a desktop sidebar or a mobile bottom navigation bar.

## Project Layout

The runnable source application is in [`mini/`](./mini).

```text
full stack/
├── mini/                         # Primary Vite + React application
│   ├── public/                   # Static public assets, when present
│   ├── src/
│   │   ├── app/store.js          # Redux store, data, actions, persistence
│   │   ├── components/
│   │   │   ├── BrewCard.jsx      # Brew-method selector
│   │   │   ├── Header.jsx        # Status, profile, sound, and theme controls
│   │   │   ├── Navigation.jsx    # Dashboard/history navigation
│   │   │   └── Timer.jsx         # Countdown and circular progress UI
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx     # Method selection and timer page
│   │   │   └── History.jsx       # Saved-brew journal
│   │   ├── App.jsx               # Application routes and layout
│   │   ├── main.jsx              # React, Redux, and router entry point
│   │   └── styles.css            # Global responsive theme styles
│   ├── dist/                     # Generated production build
│   ├── index.html                # Vite HTML entry
│   ├── package.json              # Application dependencies and scripts
│   └── vite.config.js            # Vite/React configuration
├── App.jsx                       # Flattened source snapshot
├── store.js                      # Flattened Redux snapshot
├── styles.css                    # Flattened stylesheet snapshot
├── index.html                    # Existing built-page entry
├── package.json                  # Workspace-level package metadata
└── README.md
```

## Project Functions

| Function/component | Responsibility |
|---|---|
| `METHODS` | Defines Espresso, French Press, and AeroPress durations and ratios. |
| `formatTime(seconds)` | Converts seconds into `MM:SS`. |
| `playChime()` | Creates a short Web Audio API completion tone. |
| `readHistory()` | Loads and validates brew history from `localStorage`. |
| Redux `brewSlice` | Stores the selected method, countdown, running state, theme, sound, barista name, completion count, and history. |
| `selectMethod` | Changes the brewing method and resets the timer. |
| `startTimer` / `pauseTimer` / `resetTimer` | Control countdown execution. |
| `tick` | Decrements the countdown and records a completion. |
| `toggleTheme` / `toggleSound` | Changes the theme and notification setting. |
| `setBaristaName` | Updates the editable barista name. |
| `addBrewToHistory` / `deleteBrew` / `clearHistory` | Manage saved brew entries. |
| `Timer` | Runs the interval, progress ring, completion handling, and timer controls. |
| `BrewCard` | Displays a method and dispatches method selection. |
| `History` | Shows the brew summary and saved journal entries. |
| `Header` | Provides status and account/theme/sound controls. |
| `Navigation` | Routes between Dashboard and Brew History. |

## Tech Stack

- React 19
- React DOM 19
- Redux Toolkit
- React Redux
- React Router DOM
- Vite 6
- Lucide React
- Web Audio API
- Browser `localStorage`
- CSS media queries and custom properties

## Visual Theme

The interface uses an espresso-and-crema palette:

- Cream and oat backgrounds
- Warm coffee-brown surfaces
- Caramel accents
- High-contrast espresso text
- Brown, tan, and caramel states for dark and light modes

## Run the Project

```bash
cd mini
npm install
npm run dev
```

Open the local URL printed by Vite. The development server is configured for port `3000`.

## Production Build

```bash
cd mini
npm run build
npm run preview
```

The generated production files are written to [`mini/dist/`](./mini/dist).

## Browser Support

Use a current version of Chrome, Firefox, Safari, or Edge. Microphone or location permissions are not required.

## Persistence

Only completed brew history is persisted. It is stored under the `coffee_history` key in browser `localStorage`; deleting it in browser settings resets the history.
