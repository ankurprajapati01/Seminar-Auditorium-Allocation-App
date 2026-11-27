import React from 'react';
import StatCard from '../components/StatCard';

function Auditoriums() {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Auditoriums &amp; Seminar Halls</h1>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Main Auditoriums" value="2" />
        <StatCard title="Seminar Halls" value="4" />
        <StatCard title="Total Capacity" value="1,250" />
      </div>
    </div>
  );
}

export default Auditoriums;
