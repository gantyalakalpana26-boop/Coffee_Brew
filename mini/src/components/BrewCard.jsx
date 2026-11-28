import { useDispatch, useSelector } from 'react-redux';
import { formatTime, selectMethod } from '../app/store.js';

export default function BrewCard({ method }) {
  const dispatch = useDispatch();
  const selectedMethod = useSelector((state) => state.brew.selectedMethod);
  const isSelected = selectedMethod === method.id;

  return (
    <button
      type="button"
      className={`brew-card${isSelected ? ' selected' : ''}`}
      onClick={() => dispatch(selectMethod(method.id))}
      aria-pressed={isSelected}
    >
      <span className="brew-card-info">
        <strong>{method.name}</strong>
      </span>
      <span className="brew-card-meta">
        <strong>{formatTime(method.duration)}</strong>
      </span>
    </button>
  );
}
