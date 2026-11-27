import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar({ currentUser }) {
  return (
    <aside className="sidebar" aria-label="Sidebar navigation">
      <div className="sidebar-section">
        <p className="sidebar-heading">General</p>
        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/auditoriums"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Auditoriums
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Booking
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Events
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">Role Portals</p>
        <nav className="sidebar-nav">
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Admin Dashboard
          </NavLink>
          <NavLink
            to="/faculty"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Faculty Dashboard
          </NavLink>
          <NavLink
            to="/student"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            Student Dashboard
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">Authentication</p>
        <nav className="sidebar-nav">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            {currentUser ? 'Session / Switch Role' : 'Login'}
          </NavLink>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
