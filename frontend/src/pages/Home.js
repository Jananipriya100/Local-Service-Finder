import React from 'react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { name: 'Plumbing', icon: '🔧' },
  { name: 'Electrician', icon: '💡' },
  { name: 'Cleaning', icon: '🧹' },
  { name: 'Tutoring', icon: '📚' },
  { name: 'Carpentry', icon: '🪚' },
  { name: 'Painting', icon: '🎨' },
  { name: 'Gardening', icon: '🌱' },
  { name: 'Appliance Repair', icon: '🔌' },
];

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Find trusted local service providers, fast.</h1>
        <p>Book plumbers, electricians, tutors, cleaners and more — all in one place.</p>
        <Link to="/search" className="btn btn-primary btn-lg">Browse Services</Link>
      </section>

      <section className="container">
        <h2 className="section-title">Popular Categories</h2>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.name} to={`/search?category=${encodeURIComponent(c.name)}`} className="category-card">
              <span className="category-icon">{c.icon}</span>
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container how-it-works">
        <h2 className="section-title">How it works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <span className="step-num">1</span>
            <h3>Search</h3>
            <p>Find the right service provider by category, location, or keyword.</p>
          </div>
          <div className="step-card">
            <span className="step-num">2</span>
            <h3>Book</h3>
            <p>Pick a date and time slot that works for you and send a booking request.</p>
          </div>
          <div className="step-card">
            <span className="step-num">3</span>
            <h3>Review</h3>
            <p>After the service is done, leave a rating and review to help others.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
