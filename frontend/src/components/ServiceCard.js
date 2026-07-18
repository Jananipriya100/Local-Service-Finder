import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

export default function ServiceCard({ service }) {
  return (
    <div className="service-card">
      <div className="service-card-header">
        <h3>{service.title}</h3>
        <span className="badge">{service.category}</span>
      </div>
      <p className="service-desc">{service.description}</p>
      <div className="service-meta">
        <span>📍 {service.location}</span>
        <span>💲 {service.price} {service.priceUnit || ''}</span>
      </div>
      <div className="service-meta">
        <StarRating value={service.averageRating} readOnly size={16} />
        <span className="muted"> ({service.totalReviews} reviews)</span>
      </div>
      <div className="service-provider">
        by {service.providerBusinessName || service.providerName}
      </div>
      <Link to={`/services/${service.id}`} className="btn btn-primary btn-block">
        View & Book
      </Link>
    </div>
  );
}
