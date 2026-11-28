import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  addBrewToHistory,
  formatTime,
  METHODS,
  pauseTimer,
  playChime,
  resetTimer,
  startTimer,
  tick,
} from '../app/store.js';

const RING_SIZE = 264;
const RING_RADIUS = 117;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Timer() {
  const dispatch = useDispatch();
  const {
    selectedMethod,
    remainingSeconds,
    isRunning,
    soundEnabled,
    completionCount,
    baristaName,
  } = useSelector((state) => state.brew);
  const completedRef = useRef(completionCount);
  const method = METHODS.find((item) => item.id === selectedMethod);
  const progress = 1 - remainingSeconds / method.duration;
  const strokeOffset = RING_CIRCUMFERENCE * (1 - progress);

  useEffect(() => {
    if (!isRunning) return undefined;
    const intervalId = window.setInterval(() => dispatch(tick()), 1000);
    return () => window.clearInterval(intervalId);
  }, [dispatch, isRunning]);

  useEffect(() => {
    if (completionCount === completedRef.current) return;
    completedRef.current = completionCount;
    dispatch(addBrewToHistory({
      id: `${Date.now()}-${completionCount}`,
      methodId: method.id,
      methodName: method.name,
      ratio: method.ratio,
      duration: method.duration,
      completedAt: new Date().toISOString(),
      baristaName: baristaName.trim() || 'Barista',
    }));
    if (soundEnabled) playChime();
  }, [baristaName, completionCount, dispatch, method, soundEnabled]);

  return (
    <section className="timer-panel" aria-label={`${method.name} timer`}>
      <div className="timer-workspace">
        <div className="timer-stage">
          <svg className="progress-ring" width={RING_SIZE} height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`} role="img" aria-label={`${Math.round(progress * 100)} percent complete`}>
            <circle className="ring-track" cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS} />
            <circle
              className="ring-progress"
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RING_RADIUS}
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
              transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
            />
          </svg>
          <div className="timer-readout">
            <span className="timer-time" aria-live="polite">{formatTime(remainingSeconds)}</span>
          </div>
        </div>
        <div className="timer-details">
          <p className="timer-ratio"><span>RATIO</span><strong>{method.ratio}</strong></p>
          <div className="timer-controls">
            <button className="button button-primary" type="button" onClick={() => dispatch(isRunning ? pauseTimer() : startTimer())} disabled={!isRunning && remainingSeconds === 0}>
              {isRunning ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button className="button button-quiet" type="button" onClick={() => dispatch(resetTimer())} aria-label="Reset timer">
              <RotateCcw size={17} /> Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
