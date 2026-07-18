import React from 'react';

const COLORS = {
  PENDING: '#f59e0b',
  CONFIRMED: '#2563eb',
  COMPLETED: '#16a34a',
  REJECTED: '#dc2626',
  CANCELLED: '#6b7280',
};

export default function StatusBadge({ status }) {
  const color = COLORS[status] || '#6b7280';
  return (
    <span className="status-badge" style={{ backgroundColor: `${color}20`, color }}>
      {status}
    </span>
  );
}
