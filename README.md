<div align="center">

# 🛠️ ServiceFinder
### Local Service Finder & Booking Platform

A full-stack web app connecting customers with trusted local service providers — search, book, and review plumbers, electricians, tutors, cleaners, and more, all in one place.

[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Maven](https://img.shields.io/badge/Build-Maven-C71A36?style=flat-square&logo=apachemaven&logoColor=white)](https://maven.apache.org/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)

</div>

---

## ✨ Overview

**ServiceFinder** is a role-based marketplace that lets **Customers** discover and book local service providers, lets **Providers** list and manage their services, and gives **Admins** full oversight of the platform — all secured with JWT authentication and a clean React frontend.

## 🚀 Features

| | |
|---|---|
| 🔐 **Auth** | Secure registration & login with JWT, BCrypt password hashing |
| 👥 **Roles** | Customer, Provider, and Admin — each with tailored dashboards |
| 🔎 **Search** | Filter services by keyword, category, and location |
| 📅 **Bookings** | Full lifecycle — request → confirm/reject → complete → cancel |
| ⭐ **Reviews** | Ratings tied to completed bookings, auto-averaged per listing |
| 📊 **Admin Panel** | Platform stats, user management, service & booking oversight |

## 🧰 Tech Stack

**Frontend** — React.js · React Router · Axios · CSS
**Backend** — Java 21 · Spring Boot 3 · Spring Security · Spring Data JPA · JWT (jjwt)
**Database** — MySQL 8

## 📁 Project Structure

```
local-service-finder/
├── backend/                  # Spring Boot REST API
│   └── src/main/java/com/servicefinder/
│       ├── config/            # Security configuration
│       ├── security/          # JWT utils, filters, UserDetails
│       ├── model/               # JPA entities
│       ├── repository/          # Spring Data repositories
│       ├── dto/                  # Request/response DTOs
│       ├── service/               # Business logic
│       ├── controller/             # REST controllers
│       └── exception/               # Global exception handling
├── frontend/                 # React application
│   └── src/
│       ├── api/                # Axios instance + JWT interceptor
│       ├── context/              # Auth context
│       ├── components/            # Reusable UI components
│       └── pages/                   # Route-level pages
└── database.sql              # Reference schema
```

## ⚡ Quick Start

### Prerequisites
- Java 21 (JDK)
- Maven 3.6+
- Node.js 18+ & npm
- MySQL 8

### 1️⃣ Database
```sql
CREATE DATABASE service_finder_db;
```
Update credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### 2️⃣ Backend
```bash
cd backend
mvn clean spring-boot:run
```
Runs on **http://localhost:8080**

### 3️⃣ Frontend
```bash
cd frontend
npm install
npm start
```
Runs on **http://localhost:3000**

## 🧑‍💻 User Flow

1. **Register** as a Customer or Provider
2. **Providers** list services from *My Services → Add New Service*
3. **Customers** search and submit booking requests
4. **Providers** accept/reject/complete bookings from *Booking Requests*
5. **Customers** leave ratings & reviews on completed bookings
6. **Admins** monitor everything from the Admin Dashboard

> To create an Admin account, register via the API directly with `"role": "ADMIN"` (the UI only exposes Customer/Provider signup by design).

## 📡 API Reference

| Method | Endpoint | Access |
|---|---|---|
| `POST` | `/api/auth/register` | Public |
| `POST` | `/api/auth/login` | Public |
| `GET` | `/api/services?keyword=&category=&location=` | Public |
| `GET` | `/api/services/{id}` | Public |
| `POST` | `/api/services` | Provider |
| `PUT` / `DELETE` | `/api/services/{id}` | Provider (owner) / Admin |
| `GET` | `/api/services/my-listings` | Provider |
| `POST` | `/api/bookings` | Customer |
| `GET` | `/api/bookings/my-bookings` | Customer |
| `GET` | `/api/bookings/provider-bookings` | Provider |
| `PATCH` | `/api/bookings/{id}/status` | Customer (cancel) / Provider (confirm/reject/complete) |
| `POST` | `/api/reviews` | Customer |
| `GET` | `/api/reviews/service/{serviceId}` | Public |
| `GET` | `/api/admin/stats` `/users` `/services` `/bookings` | Admin |

## 🔒 Security

- Passwords hashed with **BCrypt**
- Stateless **JWT** bearer authentication (`Authorization: Bearer <token>`)
- CORS restricted to `http://localhost:3000` by default
- ⚠️ Change `jwt.secret` in `application.properties` before deploying to production

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

Made with ☕ and Spring Boot

</div>
