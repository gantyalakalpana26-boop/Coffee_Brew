import { configureStore, createSlice } from '@reduxjs/toolkit';

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const METHODS = [
  { id: 'espresso', name: 'Espresso', duration: 30, ratio: '1:2', detail: 'Rich & concentrated' },
  { id: 'french-press', name: 'French Press', duration: 240, ratio: '1:15', detail: 'Full-bodied & smooth' },
  { id: 'aeropress', name: 'AeroPress', duration: 120, ratio: '1:14', detail: 'Clean & balanced' },
];

export const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remainingSeconds = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainingSeconds}`;
};

export const playChime = () => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  context.resume().then(() => {
    const now = context.currentTime;
    [659.25, 830.61, 987.77].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now + index * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.18, now + index * 0.18 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.18 + 0.55);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now + index * 0.18);
      oscillator.stop(now + index * 0.18 + 0.6);
    });
    window.setTimeout(() => context.close(), 1200);
  }).catch((error) => {
    console.error('Unable to play the brew completion chime.', error);
    context.close();
  });
};

const readHistory = () => {
  try {
    const savedHistory = window.localStorage.getItem('coffee_history');
    const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];
    return Array.isArray(parsedHistory) ? parsedHistory : [];
  } catch (error) {
    console.error('Unable to read saved coffee history.', error);
    return [];
  }
};

const brewSlice = createSlice({
  name: 'brew',
  initialState: {
    selectedMethod: METHODS[0].id,
    remainingSeconds: METHODS[0].duration,
    isRunning: false,
    completionCount: 0,
    soundEnabled: true,
    theme: THEMES.LIGHT,
    baristaName: 'Alex Morgan',
    history: readHistory(),
  },
  reducers: {
    selectMethod(state, action) {
      const method = METHODS.find((item) => item.id === action.payload);
      if (!method) return;
      state.selectedMethod = method.id;
      state.remainingSeconds = method.duration;
      state.isRunning = false;
    },
    startTimer(state) {
      if (state.remainingSeconds > 0) state.isRunning = true;
    },
    pauseTimer(state) {
      state.isRunning = false;
    },
    resetTimer(state) {
      const method = METHODS.find((item) => item.id === state.selectedMethod);
      state.remainingSeconds = method.duration;
      state.isRunning = false;
    },
    tick(state) {
      if (!state.isRunning) return;
      if (state.remainingSeconds <= 1) {
        state.remainingSeconds = 0;
        state.isRunning = false;
        state.completionCount += 1;
      } else {
        state.remainingSeconds -= 1;
      }
    },
    toggleSound(state) {
      state.soundEnabled = !state.soundEnabled;
    },
    toggleTheme(state) {
      state.theme = state.theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
    },
    setBaristaName(state, action) {
      state.baristaName = action.payload;
    },
    addBrewToHistory(state, action) {
      state.history.unshift(action.payload);
    },
    deleteBrew(state, action) {
      state.history = state.history.filter((brew) => brew.id !== action.payload);
    },
    clearHistory(state) {
      state.history = [];
    },
  },
});

export const {
  selectMethod,
  startTimer,
  pauseTimer,
  resetTimer,
  tick,
  toggleSound,
  toggleTheme,
  setBaristaName,
  addBrewToHistory,
  deleteBrew,
  clearHistory,
} = brewSlice.actions;

export const store = configureStore({
  reducer: { brew: brewSlice.reducer },
});

store.subscribe(() => {
  try {
    window.localStorage.setItem('coffee_history', JSON.stringify(store.getState().brew.history));
  } catch (error) {
    console.error('Unable to save coffee history.', error);
  }
});
