import React from 'react';
import StatCard from '../components/StatCard';

function Booking() {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Venue Booking</h1>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Available Slots" value="14" />
        <StatCard title="Pending Approval" value="4" />
        <StatCard title="Confirmed" value="9" />
      </div>
    </div>
  );
}

export default Booking;
