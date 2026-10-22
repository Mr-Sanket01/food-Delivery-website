# FoodieFrenzy - Backend REST API

The Express 5 & MongoDB backend service for **FoodieFrenzy**, providing authentication, catalog management, shopping cart persistence, Stripe checkout integration, and dining table reservations.

---

## Features

- **Authentication**: User registration and login with bcrypt hashing and JWT tokens.
- **Menu Management**: Food item CRUD with multipart image uploads using Multer.
- **Cart API**: User-associated cart storage with quantity increments, updates, and clearing.
- **Orders & Payments**: Order placement supporting Cash on Delivery (COD) and Stripe Checkout sessions.
- **Dining Reservations**: Table bookings with service-hours validation (11:00 AM - 10:00 PM) and administrative status workflows (*Pending*, *Approved*, *Declined*, *Cancelled*).
- **Static File Serving**: Serves uploaded images under `/uploads`.

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 5
- **Database**: MongoDB with Mongoose 8
- **Authentication**: JSON Web Token (`jsonwebtoken`), `bcrypt`
- **File Uploads**: `multer`
- **Payments**: `stripe`
- **Validation**: `validator`

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example configuration file:
```bash
cp .env.example .env     # On Windows: copy .env.example .env
```

Set the required environment variables:
- `PORT` (default: 4000)
- `MONGODB_URI` (MongoDB connection string)
- `JWT_SECRET` (JWT signing secret)
- `FRONTEND_URL` (e.g. `http://localhost:5173`)
- `STRIPE_SECRET_KEY` (optional, for card payments)

### 3. Start the Server

```bash
npm start
```

The server will listen on [http://localhost:4000](http://localhost:4000).
