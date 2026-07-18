import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'CUSTOMER',
    businessName: '',
    bio: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await register(form);
      if (user.role === 'PROVIDER') navigate('/provider/dashboard');
      else navigate('/search');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create your account</h2>
        <p className="muted">Join as a customer to book services, or a provider to offer them.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <label>I am a...</label>
        <div className="role-toggle">
          <button type="button"
            className={form.role === 'CUSTOMER' ? 'role-btn active' : 'role-btn'}
            onClick={() => setForm({ ...form, role: 'CUSTOMER' })}>
            Customer
          </button>
          <button type="button"
            className={form.role === 'PROVIDER' ? 'role-btn active' : 'role-btn'}
            onClick={() => setForm({ ...form, role: 'PROVIDER' })}>
            Service Provider
          </button>
        </div>

        <label>Full Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} />

        <label>Phone</label>
        <input type="text" name="phone" value={form.phone} onChange={handleChange} />

        <label>Address</label>
        <input type="text" name="address" value={form.address} onChange={handleChange} />

        {form.role === 'PROVIDER' && (
          <>
            <label>Business Name</label>
            <input type="text" name="businessName" value={form.businessName} onChange={handleChange} />

            <label>Short Bio</label>
            <textarea name="bio" rows={3} value={form.bio} onChange={handleChange} />
          </>
        )}

        <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
