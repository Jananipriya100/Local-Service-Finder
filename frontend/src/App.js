import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ServiceSearch from './pages/ServiceSearch';
import ServiceDetail from './pages/ServiceDetail';
import MyBookings from './pages/MyBookings';
import ProviderDashboard from './pages/ProviderDashboard';
import ProviderBookings from './pages/ProviderBookings';
import AddService from './pages/AddService';
import AdminDashboard from './pages/AdminDashboard';

function NotFound() {
  return (
    <div className="container">
      <h2>404 - Page Not Found</h2>
      <p className="muted">The page you're looking for doesn't exist.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/search" element={<ServiceSearch />} />
            <Route path="/services/:id" element={<ServiceDetail />} />

            <Route path="/my-bookings" element={
              <PrivateRoute allowedRoles={['CUSTOMER']}><MyBookings /></PrivateRoute>
            } />

            <Route path="/provider/dashboard" element={
              <PrivateRoute allowedRoles={['PROVIDER']}><ProviderDashboard /></PrivateRoute>
            } />
            <Route path="/provider/add-service" element={
              <PrivateRoute allowedRoles={['PROVIDER']}><AddService /></PrivateRoute>
            } />
            <Route path="/provider/bookings" element={
              <PrivateRoute allowedRoles={['PROVIDER']}><ProviderBookings /></PrivateRoute>
            } />

            <Route path="/admin" element={
              <PrivateRoute allowedRoles={['ADMIN']}><AdminDashboard /></PrivateRoute>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© {new Date().getFullYear()} ServiceFinder — Local Service Finder & Booking Platform</p>
        </footer>
      </AuthProvider>
    </BrowserRouter>
  );
}
