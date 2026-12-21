import { Link, NavLink } from 'react-router-dom';
import { BookOpen, CheckSquare, Info, LayoutDashboard, ListTodo, PlusCircle } from 'lucide-react';

function Navbar() {
  const getNavLinkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <BookOpen size={18} />
        <Link to="/" className="brand-link">
          Student Task Manager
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
    </header>
  );
}

export default Navbar;
