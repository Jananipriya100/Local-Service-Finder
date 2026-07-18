import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import ReviewList from '../components/ReviewList';

export default function ServiceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [bookingDate, setBookingDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [svcRes, revRes] = await Promise.all([
        api.get(`/services/${id}`),
        api.get(`/reviews/service/${id}`),
      ]);
      setService(svcRes.data);
      setReviews(revRes.data);
    } catch (err) {
      setError('Service not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingMsg('');

    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'CUSTOMER') {
      setBookingMsg('Only customer accounts can book services.');
      return;
    }

    setBookingLoading(true);
    try {
      await api.post('/bookings', {
        serviceId: Number(id),
        bookingDate,
        timeSlot,
        notes,
      });
      setBookingMsg('success:Booking request sent! Track it in "My Bookings".');
      setBookingDate('');
      setTimeSlot('');
      setNotes('');
    } catch (err) {
      setBookingMsg('error:' + (err.response?.data?.message || 'Could not create booking.'));
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!service) return null;

  return (
    <div className="container">
      <div className="detail-grid">
        <div>
          <span className="badge">{service.category}</span>
          <h1>{service.title}</h1>
          <div className="service-meta">
            <StarRating value={service.averageRating} readOnly />
            <span className="muted">({service.totalReviews} reviews)</span>
          </div>
          <p className="service-provider-line">
            Offered by <strong>{service.providerBusinessName || service.providerName}</strong>
            {service.providerPhone && <> · ☎ {service.providerPhone}</>}
          </p>
          <p>{service.description}</p>
          <div className="detail-meta">
            <span>📍 {service.location}</span>
            <span>💲 {service.price} {service.priceUnit}</span>
          </div>

          <h3 className="section-title-sm">Reviews</h3>
          <ReviewList reviews={reviews} />
        </div>

        <div className="booking-panel">
          <h3>Request a Booking</h3>
          {bookingMsg && (
            <div className={`alert ${bookingMsg.startsWith('success') ? 'alert-success' : 'alert-error'}`}>
              {bookingMsg.split(':').slice(1).join(':')}
            </div>
          )}
          <form onSubmit={handleBook}>
            <label>Date</label>
            <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)}
                   min={new Date().toISOString().split('T')[0]} required />

            <label>Preferred Time Slot</label>
            <input type="text" placeholder="e.g. 10:00 AM - 12:00 PM" value={timeSlot}
                   onChange={(e) => setTimeSlot(e.target.value)} />

            <label>Notes for the provider</label>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)}
                      placeholder="Describe what you need..." />

            <button className="btn btn-primary btn-block" type="submit" disabled={bookingLoading}>
              {bookingLoading ? 'Sending...' : 'Request Booking'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
