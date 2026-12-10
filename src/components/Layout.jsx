import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

export function Header({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <header className="top-nav">
      <div className="page-wrap top-nav-inner">
        <Link to={user?.role === 'admin' ? '/admin' : '/'} className="brand-logo">
          FindIt<span>.</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {!user && (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
              Login
            </NavLink>
          )}

          {user?.role === 'student' && (
            <>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                Home
              </NavLink>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                My Reports
              </NavLink>
              <span className="nav-user-pill">{user.name}</span>
              <button type="button" className="nav-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}

          {user?.role === 'admin' && (
            <>
              <Link
                to="/admin"
                className={
                  location.pathname === '/admin' && !location.search.includes('tab=') ? 'active' : ''
                }
              >
                Dashboard
              </Link>
              <Link
                to="/admin?tab=reports"
                className={location.search === '?tab=reports' ? 'active' : ''}
              >
                All Reports
              </Link>
              <Link
                to="/admin?tab=claims"
                className={location.search === '?tab=claims' ? 'active' : ''}
              >
                Claims
              </Link>
              <span className="nav-user-pill">Admin</span>
              <button type="button" className="nav-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="simple-footer">
      <div className="page-wrap">
        FindIt — College Lost &amp; Found Management System
      </div>
    </footer>
  );
}
