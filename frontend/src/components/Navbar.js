import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">🛠️</span> ServiceFinder
        </Link>

        <div className="nav-links">
          <Link to="/search">Find Services</Link>

          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="nav-cta">Sign Up</Link>
            </>
          )}

          {user && user.role === 'CUSTOMER' && (
            <Link to="/my-bookings">My Bookings</Link>
          )}

          {user && user.role === 'PROVIDER' && (
            <>
              <Link to="/provider/dashboard">My Services</Link>
              <Link to="/provider/bookings">Booking Requests</Link>
            </>
          )}

          {user && user.role === 'ADMIN' && (
            <Link to="/admin">Admin Dashboard</Link>
          )}

          {user && (
            <div className="nav-user">
              <span className="nav-username">Hi, {user.name.split(' ')[0]}</span>
              <button className="btn-link" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
