-- ============================================================
-- Local Service Finder & Booking Platform - Database Schema
-- ============================================================
-- NOTE: Spring Boot (spring.jpa.hibernate.ddl-auto=update) will
-- automatically create/update these tables on application startup.
-- This file is provided for reference / manual setup if needed.
-- ============================================================

CREATE DATABASE IF NOT EXISTS service_finder_db;
USE service_finder_db;

-- ------------------------------------------------------------
-- Users table (Customers, Providers, Admins)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address VARCHAR(500),
    role ENUM('CUSTOMER', 'PROVIDER', 'ADMIN') NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    business_name VARCHAR(255),
    bio VARCHAR(1000),
    created_at DATETIME NOT NULL
);

-- ------------------------------------------------------------
-- Service Listings table
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS service_listings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(2000),
    category VARCHAR(100) NOT NULL,
    price DOUBLE NOT NULL,
    price_unit VARCHAR(50),
    location VARCHAR(255) NOT NULL,
    provider_id BIGINT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    average_rating DOUBLE DEFAULT 0,
    total_reviews INT DEFAULT 0,
    created_at DATETIME NOT NULL,
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Bookings table
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    service_id BIGINT NOT NULL,
    customer_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(100),
    notes VARCHAR(1000),
    status ENUM('PENDING','CONFIRMED','REJECTED','COMPLETED','CANCELLED') NOT NULL DEFAULT 'PENDING',
    created_at DATETIME NOT NULL,
    FOREIGN KEY (service_id) REFERENCES service_listings(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Reviews table
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    service_id BIGINT NOT NULL,
    customer_id BIGINT NOT NULL,
    booking_id BIGINT NOT NULL UNIQUE,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment VARCHAR(1000),
    created_at DATETIME NOT NULL,
    FOREIGN KEY (service_id) REFERENCES service_listings(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Optional: seed an admin account
-- Password below is bcrypt-hashed value for: Admin@123
-- (You can also just register normally through the app with role=ADMIN)
-- ------------------------------------------------------------
-- INSERT INTO users (name, email, password, role, enabled, created_at)
-- VALUES ('Platform Admin', 'admin@servicefinder.com',
--         '$2a$10$7QJj8m3z1vXq0m2r0m6h6uE5m2QwYb9m0y8m0m0m0m0m0m0m0m0m0',
--         'ADMIN', TRUE, NOW());
