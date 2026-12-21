import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  CheckSquare,
  Info,
  LayoutDashboard,
  ListTodo,
  Moon,
  PlusCircle,
  Sun,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const getNavLinkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-icon" aria-hidden="true">
            <BookOpen size={17} />
          </span>
          <Link to="/" className="brand-link">
            TaskFlow
          </Link>
        </div>

        <nav className="navbar-links" aria-label="Main Navigation">
          <NavLink to="/" end className={getNavLinkClass}>
            <LayoutDashboard size={15} /> Dashboard
          </NavLink>
          <NavLink to="/tasks" className={getNavLinkClass}>
            <ListTodo size={15} /> All Tasks
          </NavLink>
          <NavLink to="/add-task" className={getNavLinkClass}>
            <PlusCircle size={15} /> Add Task
          </NavLink>
          <NavLink to="/completed" className={getNavLinkClass}>
            <CheckSquare size={15} /> Completed
          </NavLink>
          <NavLink to="/about" className={getNavLinkClass}>
            <Info size={15} /> About
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
