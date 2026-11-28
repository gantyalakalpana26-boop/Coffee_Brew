import { useDispatch, useSelector } from 'react-redux';
import { Moon, Sun, Volume2, VolumeX, Coffee } from 'lucide-react';
import { setBaristaName, toggleSound, toggleTheme } from '../app/store.js';

export default function Header() {
  const dispatch = useDispatch();
  const { isRunning, soundEnabled, theme, baristaName } = useSelector((state) => state.brew);

  return (
    <header className="topbar">
      <a className="brand" href="/dashboard" aria-label="Coffee Brew Timer home">
        <span className="brand-mark"><Coffee size={20} strokeWidth={2.2} /></span>
        <span className="brand-copy">
          <strong>Coffee timer</strong>
        </span>
      </a>
      <div className="topbar-right">
        <span className={`status-badge ${isRunning ? 'status-brewing' : ''}`}>
          <span className="status-dot" />
          {isRunning ? 'Brewing' : 'Idle'}
        </span>
        <div className="topbar-divider" />
        <button
          className="icon-button"
          type="button"
          onClick={() => dispatch(toggleSound())}
          aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
          title={soundEnabled ? 'Sound on' : 'Sound off'}
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={() => dispatch(toggleTheme())}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <div className="topbar-divider name-divider" />
        <label className="barista-profile">
          <span className="avatar">{(baristaName.trim()[0] || 'B').toUpperCase()}</span>
          <input
            aria-label="Barista name"
            value={baristaName}
            maxLength={24}
            onChange={(event) => dispatch(setBaristaName(event.target.value))}
          />
        </label>
      </div>
    </header>
  );
}
