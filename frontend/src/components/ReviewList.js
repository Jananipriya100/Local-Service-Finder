import React from 'react';
import StarRating from './StarRating';

export default function ReviewList({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return <p className="muted">No reviews yet. Be the first to review this service!</p>;
  }

  return (
    <div className="review-list">
      {reviews.map((r) => (
        <div key={r.id} className="review-item">
          <div className="review-item-header">
            <strong>{r.customerName}</strong>
            <StarRating value={r.rating} readOnly size={14} />
          </div>
          {r.comment && <p className="review-comment">{r.comment}</p>}
          <span className="muted small">{new Date(r.createdAt).toLocaleDateString()}</span>
        </div>
      ))}
    </div>
  );
}
