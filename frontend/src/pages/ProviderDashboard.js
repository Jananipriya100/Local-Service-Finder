import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import StarRating from '../components/StarRating';

export default function ProviderDashboard() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/services/my-listings');
      setServices(res.data);
    } catch (err) {
      setError('Could not load your services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggleActive = async (service) => {
    try {
      await api.patch(`/services/${service.id}/status`, null, { params: { active: !service.active } });
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not update service.');
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm('Delete this service listing permanently?')) return;
    try {
      await api.delete(`/services/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete service.');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="page-header-row">
        <h2 className="section-title">My Services</h2>
        <Link to="/provider/add-service" className="btn btn-primary">+ Add New Service</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {services.length === 0 && (
        <p className="muted">You haven't listed any services yet. Add one to start receiving bookings.</p>
      )}

      <div className="provider-table">
        {services.map((s) => (
          <div key={s.id} className="provider-row">
            <div>
              <h4>{s.title}</h4>
              <span className="badge">{s.category}</span>
              <span className="muted"> · {s.location} · ${s.price} {s.priceUnit}</span>
              <div><StarRating value={s.averageRating} readOnly size={14} /> <span className="muted small">({s.totalReviews})</span></div>
            </div>
            <div className="provider-row-actions">
              <span className={`status-pill ${s.active ? 'active' : 'inactive'}`}>
                {s.active ? 'Active' : 'Inactive'}
              </span>
              <button className="btn btn-outline" onClick={() => toggleActive(s)}>
                {s.active ? 'Deactivate' : 'Activate'}
              </button>
              <button className="btn btn-outline-danger" onClick={() => deleteService(s.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
