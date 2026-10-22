# FoodieFrenzy - Customer Frontend

The customer-facing web application for **FoodieFrenzy**, built with **React 19**, **Vite**, and **Tailwind CSS v4**.

---

## Features

- **Menu & Search**: Interactive menu exploration filtered by category (*Breakfast, Lunch, Dinner, Desserts, Drinks*), with instant search and dish likes/ratings.
- **Shopping Cart**: Real-time cart state with quantity adjustments, subtotal math, and automatic synchronization with the backend API.
- **Checkout & Payments**: Supports Cash on Delivery (COD) and Online Card Payment via Stripe Checkout.
- **Order Tracking**: Detailed user order history with delivery details and live preparation/delivery status.
- **Table Reservation**: Complete dining reservation booking and management system.
- **Authentication**: Modal-based sign up and login with JWT storage and protected customer routes.

---

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
- **Animations**: Framer Motion
- **Feedback**: React Hot Toast
- **Icons**: React Icons
- **HTTP Client**: Axios

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

The application will run by default on [http://localhost:5173](http://localhost:5173).

> **Note**: Ensure the backend server is running on `http://localhost:4000` to allow the frontend to fetch menu items and handle authentication.

### 3. Build for Production

```bash
npm run build
```

The compiled production bundle will be generated in the `dist/` directory.

### 4. Other Available Scripts

- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint checks.
