import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';

export default function ProviderBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/provider-bookings');
      setBookings(res.data.sort((a, b) => b.id - a.id));
    } catch (err) {
      setError('Could not load booking requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not update booking.');
    }
  };

  const filtered = filter === 'ALL' ? bookings : bookings.filter((b) => b.status === filter);

  if (loading) return <div className="container"><p>Loading booking requests...</p></div>;

  return (
    <div className="container">
      <h2 className="section-title">Booking Requests</h2>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="filter-tabs">
        {['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'REJECTED', 'CANCELLED'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'tab active' : 'tab'}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 && <p className="muted">No bookings in this category.</p>}

      <div className="booking-list">
        {filtered.map((b) => (
          <div key={b.id} className="booking-card">
            <div className="booking-card-header">
              <h3>{b.serviceTitle}</h3>
              <StatusBadge status={b.status} />
            </div>
            <p className="muted">Customer: {b.customerName} {b.customerPhone && `· ☎ ${b.customerPhone}`}</p>
            <p>📅 {b.bookingDate} {b.timeSlot && `· ${b.timeSlot}`}</p>
            {b.notes && <p className="muted">Notes: {b.notes}</p>}

            <div className="booking-actions">
              {b.status === 'PENDING' && (
                <>
                  <button className="btn btn-primary" onClick={() => updateStatus(b.id, 'CONFIRMED')}>Confirm</button>
                  <button className="btn btn-outline-danger" onClick={() => updateStatus(b.id, 'REJECTED')}>Reject</button>
                </>
              )}
              {b.status === 'CONFIRMED' && (
                <button className="btn btn-primary" onClick={() => updateStatus(b.id, 'COMPLETED')}>Mark Completed</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
