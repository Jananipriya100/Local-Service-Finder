import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, usersRes, servicesRes, bookingsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/services'),
        api.get('/admin/bookings'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setServices(servicesRes.data);
      setBookings(bookingsRes.data.sort((a, b) => b.id - a.id));
    } catch (err) {
      setError('Could not load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const toggleUserEnabled = async (user) => {
    try {
      await api.patch(`/admin/users/${user.id}/status`, null, { params: { enabled: !user.enabled } });
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not update user.');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their data?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete user.');
    }
  };

  if (loading) return <div className="container"><p>Loading admin dashboard...</p></div>;

  return (
    <div className="container">
      <h2 className="section-title">Admin Dashboard</h2>
      {error && <div className="alert alert-error">{error}</div>}

      {stats && (
        <div className="stats-grid">
          <div className="stat-card"><span className="stat-num">{stats.totalUsers}</span><span>Total Users</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalCustomers}</span><span>Customers</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalProviders}</span><span>Providers</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalServices}</span><span>Services</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalBookings}</span><span>Bookings</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalReviews}</span><span>Reviews</span></div>
        </div>
      )}

      <div className="filter-tabs">
        <button className={tab === 'overview' ? 'tab active' : 'tab'} onClick={() => setTab('overview')}>Users</button>
        <button className={tab === 'services' ? 'tab active' : 'tab'} onClick={() => setTab('services')}>Services</button>
        <button className={tab === 'bookings' ? 'tab active' : 'tab'} onClick={() => setTab('bookings')}>Bookings</button>
      </div>

      {tab === 'overview' && (
        <div className="admin-table">
          {users.map((u) => (
            <div key={u.id} className="admin-row">
              <div>
                <strong>{u.name}</strong> <span className="badge">{u.role}</span>
                <div className="muted small">{u.email}</div>
              </div>
              <div className="provider-row-actions">
                <span className={`status-pill ${u.enabled ? 'active' : 'inactive'}`}>
                  {u.enabled ? 'Enabled' : 'Disabled'}
                </span>
                <button className="btn btn-outline" onClick={() => toggleUserEnabled(u)}>
                  {u.enabled ? 'Disable' : 'Enable'}
                </button>
                <button className="btn btn-outline-danger" onClick={() => deleteUser(u.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'services' && (
        <div className="admin-table">
          {services.map((s) => (
            <div key={s.id} className="admin-row">
              <div>
                <strong>{s.title}</strong> <span className="badge">{s.category}</span>
                <div className="muted small">by {s.providerName} · {s.location} · ${s.price}</div>
              </div>
              <span className={`status-pill ${s.active ? 'active' : 'inactive'}`}>
                {s.active ? 'Active' : 'Inactive'}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === 'bookings' && (
        <div className="admin-table">
          {bookings.map((b) => (
            <div key={b.id} className="admin-row">
              <div>
                <strong>{b.serviceTitle}</strong>
                <div className="muted small">{b.customerName} → {b.providerName} · {b.bookingDate}</div>
              </div>
              <StatusBadge status={b.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
