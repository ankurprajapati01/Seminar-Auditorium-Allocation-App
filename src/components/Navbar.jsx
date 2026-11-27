import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({ currentUser, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo" aria-hidden="true">
            SA
          </span>
          <span className="navbar-brand-text">
            <span className="navbar-title">Seminar &amp; Auditorium</span>
            <span className="navbar-subtitle">ABESEC Ghaziabad</span>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/auditoriums"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Auditoriums
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Booking
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Events
          </NavLink>
        </nav>

        <div className="navbar-actions">
          {currentUser ? (
            <div className="navbar-user">
              <span className="navbar-user-badge">
                {currentUser.username} ({currentUser.role})
              </span>
              <button
                type="button"
                className="btn btn-secondary navbar-logout-btn"
                onClick={onLogout}
              >
                Log Out
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
