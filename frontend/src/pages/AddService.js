import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CATEGORIES = ['Plumbing', 'Electrician', 'Cleaning', 'Tutoring', 'Carpentry', 'Painting', 'Gardening', 'Appliance Repair', 'Other'];

export default function AddService() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', category: 'Plumbing', price: '', priceUnit: 'per hour', location: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/services', { ...form, price: Number(form.price) });
      navigate('/provider/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create the service listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container narrow">
      <h2 className="section-title">List a New Service</h2>
      <form className="card-form" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <label>Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange}
               placeholder="e.g. Residential Plumbing Repair" required />

        <label>Description</label>
        <textarea name="description" rows={4} value={form.description} onChange={handleChange}
                  placeholder="Describe your service, experience, and what's included" />

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <div className="form-row">
          <div>
            <label>Price</label>
            <input type="number" name="price" min="0" step="0.01" value={form.price} onChange={handleChange} required />
          </div>
          <div>
            <label>Price Unit</label>
            <input type="text" name="priceUnit" value={form.priceUnit} onChange={handleChange} placeholder="per hour / per visit" />
          </div>
        </div>

        <label>Location</label>
        <input type="text" name="location" value={form.location} onChange={handleChange}
               placeholder="City / Area you serve" required />

        <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
          {loading ? 'Publishing...' : 'Publish Service'}
        </button>
      </form>
    </div>
  );
}
