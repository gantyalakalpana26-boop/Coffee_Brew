import { useDispatch, useSelector } from 'react-redux';
import { CalendarDays, Coffee, Trash2 } from 'lucide-react';
import { clearHistory, deleteBrew, formatTime, METHODS } from '../app/store.js';

const formatDate = (value) => new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
}).format(new Date(value));

export default function History() {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.brew.history);

  return (
    <div className="history-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR COFFEE JOURNAL</span>
          <h1>Brew history</h1>
          <p>A little record of the good cups you’ve made.</p>
        </div>
        {history.length > 0 && (
          <button className="button button-outline" type="button" onClick={() => dispatch(clearHistory())}>
            <Trash2 size={16} /> Clear all
          </button>
        )}
      </div>

      <div className="history-summary">
        <span className="summary-icon"><Coffee size={19} /></span>
        <div><strong>{history.length}</strong><span>{history.length === 1 ? 'brew logged' : 'brews logged'}</span></div>
        <span className="summary-note">Your completed brews live here.</span>
      </div>

      {history.length === 0 ? (
        <section className="empty-history">
          <span className="empty-icon"><CalendarDays size={25} /></span>
          <h2>Your journal is waiting</h2>
          <p>Complete a brew timer and it’ll be saved here for you.</p>
        </section>
      ) : (
        <section className="history-list" aria-label="Saved brews">
          {history.map((brew) => {
            const method = METHODS.find((item) => item.id === brew.methodId);
            return (
              <article className="history-item" key={brew.id}>
                <span className={`history-method-icon icon-${brew.methodId}`}><Coffee size={20} /></span>
                <div className="history-item-main">
                  <h2>{brew.methodName}</h2>
                  <span><CalendarDays size={14} /> {formatDate(brew.completedAt)}</span>
                </div>
                <div className="history-item-detail">
                  <span className="history-detail-label">RATIO</span>
                  <strong>{brew.ratio}</strong>
                </div>
                <div className="history-item-detail">
                  <span className="history-detail-label">BREW TIME</span>
                  <strong>{formatTime(brew.duration || method?.duration || 0)}</strong>
                </div>
                <button className="icon-button delete-button" type="button" onClick={() => dispatch(deleteBrew(brew.id))} aria-label={`Delete ${brew.methodName} brew`}>
                  <Trash2 size={17} />
                </button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
