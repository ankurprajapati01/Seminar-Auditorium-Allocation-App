import React from 'react';
import StatCard from '../components/StatCard';

function Events() {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Upcoming Events</h1>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Scheduled Events" value="8" />
        <StatCard title="This Week" value="3" />
        <StatCard title="Venues In Use" value="4" />
      </div>
    </div>
  );
}

export default Events;
