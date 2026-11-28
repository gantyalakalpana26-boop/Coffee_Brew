import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Header from './components/Header.jsx';
import Navigation from './components/Navigation.jsx';
import Dashboard from './pages/Dashboard.jsx';
import History from './pages/History.jsx';

export default function App() {
  const theme = useSelector((state) => state.brew.theme);
  const { pathname } = useLocation();

  return (
    <div className={`app-shell theme-${theme}`}>
      <Header />
      <div className="app-body">
        <Navigation />
        <main className="page-content">
          {pathname === '/dashboard' && (
            <section className="app-intro" aria-labelledby="app-intro-title">
              <h1 id="app-intro-title">Your daily brew</h1>
              <p>Choose a method and start your timer.</p>
            </section>
          )}
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
