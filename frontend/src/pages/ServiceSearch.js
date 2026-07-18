import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ServiceCard from '../components/ServiceCard';

const CATEGORIES = ['Plumbing', 'Electrician', 'Cleaning', 'Tutoring', 'Carpentry', 'Painting', 'Gardening', 'Appliance Repair'];

export default function ServiceSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');

  const fetchServices = useCallback(async (params) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/services', { params });
      setServices(res.data);
    } catch (err) {
      setError('Could not load services. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = {
      keyword: searchParams.get('keyword') || undefined,
      category: searchParams.get('category') || undefined,
      location: searchParams.get('location') || undefined,
    };
    fetchServices(params);
  }, [searchParams, fetchServices]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (keyword) params.keyword = keyword;
    if (category) params.category = category;
    if (location) params.location = location;
    setSearchParams(params);
  };

  return (
    <div className="container">
      <h2 className="section-title">Find a Service</h2>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by keyword (e.g. 'leaky faucet')"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Search</button>
      </form>

      {loading && <p>Loading services...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && services.length === 0 && (
        <p className="muted">No services found. Try adjusting your filters.</p>
      )}

      <div className="service-grid">
        {services.map((s) => <ServiceCard key={s.id} service={s} />)}
      </div>
    </div>
  );
}
