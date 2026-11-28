import { NavLink } from 'react-router-dom';
import { Clock3, LayoutDashboard } from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/history', label: 'Brew history', Icon: Clock3 },
];

export default function Navigation() {
  return (
    <nav className="navigation" aria-label="Main navigation">
      {links.map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Icon size={19} strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
