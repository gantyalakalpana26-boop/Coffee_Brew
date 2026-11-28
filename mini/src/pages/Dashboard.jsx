import { METHODS } from '../app/store.js';
import BrewCard from '../components/BrewCard.jsx';
import Timer from '../components/Timer.jsx';

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <section className="methods-section" aria-label="Choose brew method">
        <div className="brew-methods">
          {METHODS.map((method) => <BrewCard key={method.id} method={method} />)}
        </div>
      </section>
      <Timer />
    </div>
  );
}
