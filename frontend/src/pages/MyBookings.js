import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';
import StarRating from '../components/StarRating';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewingId, setReviewingId] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/my-bookings');
      setBookings(res.data.sort((a, b) => b.id - a.id));
    } catch (err) {
      setError('Could not load your bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.patch(`/bookings/${id}/status`, { status: 'CANCELLED' });
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel booking.');
    }
  };

  const submitReview = async (bookingId) => {
    setMsg('');
    try {
      await api.post('/reviews', { bookingId, rating, comment });
      setMsg('success:Thanks for your review!');
      setReviewingId(null);
      setComment('');
      setRating(5);
      load();
    } catch (err) {
      setMsg('error:' + (err.response?.data?.message || 'Could not submit review.'));
    }
  };

  if (loading) return <div className="container"><p>Loading your bookings...</p></div>;

  return (
    <div className="container">
      <h2 className="section-title">My Bookings</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {msg && (
        <div className={`alert ${msg.startsWith('success') ? 'alert-success' : 'alert-error'}`}>
          {msg.split(':').slice(1).join(':')}
        </div>
      )}

      {bookings.length === 0 && (
        <p className="muted">
          You haven't made any bookings yet. <Link to="/search">Find a service</Link> to get started.
        </p>
      )}

      <div className="booking-list">
        {bookings.map((b) => (
          <div key={b.id} className="booking-card">
            <div className="booking-card-header">
              <h3>{b.serviceTitle}</h3>
              <StatusBadge status={b.status} />
            </div>
            <p className="muted">Provider: {b.providerBusinessName || b.providerName}</p>
            <p>📅 {b.bookingDate} {b.timeSlot && `· ${b.timeSlot}`}</p>
            {b.notes && <p className="muted">Notes: {b.notes}</p>}

            <div className="booking-actions">
              {(b.status === 'PENDING' || b.status === 'CONFIRMED') && (
                <button className="btn btn-outline-danger" onClick={() => cancelBooking(b.id)}>Cancel</button>
              )}
              {b.status === 'COMPLETED' && !b.reviewed && reviewingId !== b.id && (
                <button className="btn btn-outline" onClick={() => setReviewingId(b.id)}>Leave a Review</button>
              )}
              {b.status === 'COMPLETED' && b.reviewed && (
                <span className="muted small">✓ Reviewed</span>
              )}
            </div>

            {reviewingId === b.id && (
              <div className="review-form">
                <label>Your Rating</label>
                <StarRating value={rating} onChange={setRating} size={24} />
                <label>Comment</label>
                <textarea rows={2} value={comment} onChange={(e) => setComment(e.target.value)} />
                <div className="booking-actions">
                  <button className="btn btn-primary" onClick={() => submitReview(b.id)}>Submit Review</button>
                  <button className="btn btn-outline" onClick={() => setReviewingId(null)}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
