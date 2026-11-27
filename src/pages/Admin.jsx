import React, { useState } from 'react';
import StatCard from '../components/StatCard';
import {
  allocateStudentsToAuditorium,
  getAuditoriums,
  releaseAllocation,
} from '../data/allocationData';

function Admin() {
  const [auditoriums, setAuditoriums] = useState(() => getAuditoriums());
  const [auditoriumId, setAuditoriumId] = useState('');
  const [studentGroup, setStudentGroup] = useState('');
  const [studentCount, setStudentCount] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const freeAuditoriums = auditoriums.filter(
    (item) => !item.isBooked && !item.allocation
  );
  const allocatedCount = auditoriums.filter((item) => item.allocation).length;

  const handleAllocate = (event) => {
    event.preventDefault();
    const result = allocateStudentsToAuditorium({
      auditoriumId,
      studentGroup,
      studentCount,
      eventTitle,
    });

    if (!result.success) {
      setFeedback({ type: 'error', text: result.message });
      return;
    }

    setAuditoriums(result.auditoriums);
    setAuditoriumId('');
    setStudentGroup('');
    setStudentCount('');
    setEventTitle('');
    setFeedback({ type: 'success', text: 'Students allocated to auditorium.' });
  };

  const handleRelease = (id) => {
    const updated = releaseAllocation(id);
    setAuditoriums(updated);
    setFeedback({ type: '', text: '' });
  };

  const getStatusLabel = (item) => {
    if (item.allocation) return 'Allocated';
    if (item.isBooked) return 'Booked';
    return 'Free';
  };

  const getStatusClass = (item) => {
    if (item.allocation) return 'status-allocated';
    if (item.isBooked) return 'status-booked';
    return 'status-free';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
        </div>
        <span className="badge-pill">Admin</span>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Venues" value={auditoriums.length} />
        <StatCard title="Free Halls" value={freeAuditoriums.length} />
        <StatCard title="Allocated Halls" value={allocatedCount} />
      </div>

      <section className="section-block">
        <h2 className="section-title">Allocate Students to Free Auditorium</h2>
        <form className="allocation-form" onSubmit={handleAllocate}>
          <div className="field-group">
            <label htmlFor="auditoriumId">Free Auditorium</label>
            <select
              id="auditoriumId"
              value={auditoriumId}
              onChange={(e) => setAuditoriumId(e.target.value)}
            >
              <option value="">Select free auditorium</option>
              {freeAuditoriums.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} (Cap: {item.capacity})
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="studentGroup">Student Group / Batch</label>
            <input
              id="studentGroup"
              type="text"
              placeholder="e.g. CSE 3rd Year"
              value={studentGroup}
              onChange={(e) => setStudentGroup(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="studentCount">Number of Students</label>
            <input
              id="studentCount"
              type="number"
              min="1"
              placeholder="e.g. 120"
              value={studentCount}
              onChange={(e) => setStudentCount(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="eventTitle">Session / Event</label>
            <input
              id="eventTitle"
              type="text"
              placeholder="e.g. AI Seminar"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Allocate Students
            </button>
            {feedback.text && (
              <span className={`form-feedback ${feedback.type}`}>
                {feedback.text}
              </span>
            )}
          </div>
        </form>
      </section>

      <section className="section-block">
        <h2 className="section-title">Auditorium Status</h2>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Auditorium</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Allocated Students</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {auditoriums.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.capacity}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(item)}`}>
                      {getStatusLabel(item)}
                    </span>
                  </td>
                  <td>
                    {item.allocation
                      ? `${item.allocation.studentGroup} (${item.allocation.studentCount}) — ${item.allocation.eventTitle}`
                      : '—'}
                  </td>
                  <td>
                    {item.allocation ? (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => handleRelease(item.id)}
                      >
                        Release
                      </button>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Admin;
