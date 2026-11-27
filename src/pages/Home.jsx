import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const ROLE_CARDS = [
  {
    role: 'Admin',
    description: 'Manage venues, booking requests, and schedules.',
    loginPath: '/login',
    portalPath: '/admin',
  },
  {
    role: 'Faculty / Organizer',
    description: 'Submit and track seminar or auditorium bookings.',
    loginPath: '/login',
    portalPath: '/faculty',
  },
  {
    role: 'Student',
    description: 'Browse upcoming seminars and campus events.',
    loginPath: '/login',
    portalPath: '/student',
  },
];

function Home({ currentUser }) {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Seminar &amp; Auditorium Allocation</h1>
          <p className="page-subtitle">
            Select a role to sign in or open a portal.
          </p>
        </div>

        {currentUser && (
          <span className="badge-pill">{currentUser.role}</span>
        )}
      </div>

      <div className="cards-grid">
        {ROLE_CARDS.map((card) => (
          <article key={card.role} className="role-card">
            <h2 className="role-card-title">{card.role}</h2>
            <p className="role-card-desc">{card.description}</p>
            <div className="role-card-actions">
              <Link to={card.loginPath} className="btn btn-primary">
                Login
              </Link>
              <Link to={card.portalPath} className="btn btn-secondary">
                Open
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Home;
