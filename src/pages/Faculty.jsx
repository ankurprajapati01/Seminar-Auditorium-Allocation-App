import React from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { getAuditoriums } from '../data/allocationData';

function Faculty() {
  const auditoriums = getAuditoriums();
  const freeCount = auditoriums.filter(
    (item) => !item.isBooked && !item.allocation
  ).length;
  const allocatedHalls = auditoriums.filter((item) => item.allocation);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Faculty Dashboard</h1>
        </div>
        <Link to="/booking" className="btn btn-primary">
          New Booking
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard title="Free Halls" value={freeCount} />
        <StatCard title="Allocated Halls" value={allocatedHalls.length} />
        <StatCard title="Total Venues" value={auditoriums.length} />
      </div>

      <section className="section-block">
        <h2 className="section-title">Allocated Auditoriums</h2>
        {allocatedHalls.length === 0 ? (
          <p className="empty-text">No auditoriums allocated yet.</p>
        ) : (
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Auditorium</th>
                  <th>Student Group</th>
                  <th>Students</th>
                  <th>Session / Event</th>
                </tr>
              </thead>
              <tbody>
                {allocatedHalls.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.allocation.studentGroup}</td>
                    <td>{item.allocation.studentCount}</td>
                    <td>{item.allocation.eventTitle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Faculty;
