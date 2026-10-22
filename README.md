# FoodieFrenzy 🍽️

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF.svg)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-5.x-lightgrey.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248.svg)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg)](https://tailwindcss.com/)

A modern, full-stack food delivery and dining reservation web platform built with **React 19**, **Node.js**, **Express 5**, and **MongoDB**. The platform includes a responsive customer-facing storefront, a dedicated restaurant management dashboard, and a robust REST API backend with Stripe payment processing.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Features](#features)
  - [Customer Web Application](#customer-web-application)
  - [Admin Dashboard](#admin-dashboard)
  - [Backend REST API](#backend-rest-api)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage & Running Locally](#usage--running-locally)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

FoodieFrenzy provides an end-to-end solution for restaurant operations and customer online ordering. It comprises three coordinated applications:

1. **Customer Web App (`frontend`)**: Allows users to explore categorized menus, search dishes, manage shopping carts, place food orders with Cash on Delivery (COD) or Stripe card checkout, track existing orders, and book dining tables.
2. **Admin Dashboard (`admin`)**: Equips restaurant staff to upload new food catalog items with photos, manage dishes, track customer orders through fulfillment stages, and review or approve table reservations.
3. **Backend API (`backend`)**: An Express & MongoDB service delivering secure JWT authentication, cart persistence, file upload handling via Multer, Stripe payment sessions, and reservation management.

---

## Architecture

```
                      ┌─────────────────────────────────┐
                      │    Customer Frontend (Vite)     │
                      │      http://localhost:5173      │
                      └────────────────┬────────────────┘
                                       │ HTTP / REST
                                       ▼
┌────────────────────────────────┐  Requests   ┌────────────────────────────────┐
│     Admin Dashboard (Vite)     ├────────────►│       Backend API Server       │
│      http://localhost:5174     │             │     http://localhost:4000      │
└────────────────────────────────┘             └───────┬───────────────┬────────┘
                                                       │               │
                                              Mongoose │               │ Stripe SDK
                                                       ▼               ▼
                                             ┌───────────┐     ┌───────────────┐
                                             │  MongoDB  │     │ Stripe Gateway│
                                             │ Database  │     │  (Checkout)   │
                                             └───────────┘     └───────────────┘
```

---

## Features

### Customer Web Application
- **User Authentication**: Secure user registration with email validation, password hashing, and persistent JWT-based login with protected routes.
- **Interactive Menu Catalog**: Browse food items filtered by category (*Breakfast, Lunch, Dinner, Desserts, Drinks*), with real-time search, price displays, ratings, and dish favorites counter.
- **Cart Management**: Add items to cart with live quantity updates, deletion, subtotal calculations, and persistent server-side synchronization.
- **Flexible Checkout**: Supports Cash on Delivery (COD) and Online Card Payment via Stripe Checkout with automatic session verification.
- **Order Tracking**: Detailed user order history showing ordered items, images, delivery address, payment method, payment status, and order progress (*Food Processing*, *Out for Delivery*, *Delivered*).
- **Dining Table Reservation**: Table booking system with date selection, service hours enforcement (11:00 AM - 10:00 PM), guest capacity limits (1-20), occasion selector, and special requests.
- **Reservation Management**: View personal reservations (*Pending*, *Approved*, *Declined*, *Cancelled*), cancel active bookings, and remove cancelled entries from history.
- **Modern Responsive Design**: Built with React 19, Tailwind CSS v4, Framer Motion transitions, and toast alerts (`react-hot-toast`).

### Admin Dashboard
- **Dish Catalog Management**: Upload new food dishes with name, description, category selector, pricing, rating, hearts, and dish photography via Multer.
- **Menu Inventory Overview**: Tabular view of all active menu items with one-click deletion.
- **Order Processing**: Live order queue displaying customer delivery addresses, contact numbers, itemized order contents, and status controls to transition orders from *Food Processing* to *Out for Delivery* and *Delivered*.
- **Table Booking Management**: Review pending dining reservation requests, approve or decline bookings with optional administrative notes, delete entries, and bulk-clear reservation history.

### Backend REST API
- **Modular REST Architecture**: Clean division across controllers, routes, Mongoose models, and middleware.
- **Authentication & Security**: Password encryption using `bcrypt`, JWT token issuance and verification, and CORS configuration for client endpoints.
- **File Uploads**: Handles multipart form image uploads using `multer` with static file serving under `/uploads`.
- **Payment Processing**: Integrated Stripe Checkout session generation and redirect verification.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router DOM 7, Framer Motion, Axios, React Hot Toast, React Icons |
| **Admin** | React 19, Vite, Tailwind CSS v4, React Router DOM 7, Axios, React Icons |
| **Backend** | Node.js, Express 5, MongoDB, Mongoose 8, JSON Web Token (JWT), Bcrypt, Multer, Stripe, Validator, Cors, Dotenv |

---

## Prerequisites

Ensure you have the following installed on your machine before setting up the project:

- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB server or a [MongoDB Atlas](https://www.mongodb.com/atlas) cloud cluster
- **Stripe Account** *(optional)*: For online payment processing

---

## Installation

Clone the repository to your local system:

```bash
git clone https://github.com/Mr-Sanket01/food-Delivery-website.git
cd food-Delivery-website
```

Install dependencies for all three project components:

### 1. Backend

```bash
cd backend
npm install
```

### 2. Frontend

```bash
cd ../frontend
npm install
```

### 3. Admin

```bash
cd ../admin
npm install
```

---

## Configuration

### Backend Environment Variables

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Copy the template environment file:
   ```bash
   cp .env.example .env     # On Windows (cmd/PowerShell): copy .env.example .env
   ```
3. Configure your variables inside `backend/.env`:

| Variable | Description | Default / Example | Required |
|---|---|---|:---:|
| `PORT` | Port number for the Express server | `4000` | No |
| `MONGODB_URI` | MongoDB connection URI string | `mongodb+srv://...` or `mongodb://localhost:27017/FoodFrenzy` | Yes |
| `JWT_SECRET` | Secret key used to sign JWT auth tokens | `your_jwt_secret_key` | Yes |
| `FRONTEND_URL` | Base URL of the customer frontend application | `http://localhost:5173` | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key for card payment processing | `sk_test_...` | Optional |

> **Note**: Never commit sensitive API keys or production database credentials into version control.

---

## Usage & Running Locally

To run the complete system locally, launch three terminal sessions:

### Terminal 1: Backend Server
```bash
cd backend
npm start
```
*The server will start on [http://localhost:4000](http://localhost:4000).*

### Terminal 2: Customer Frontend
```bash
cd frontend
npm run dev
```
*The client app will launch at [http://localhost:5173](http://localhost:5173).*

### Terminal 3: Admin Dashboard
```bash
cd admin
npm run dev
```
*The admin dashboard will launch at [http://localhost:5174](http://localhost:5174).*

---

## Available Scripts

### Backend (`/backend`)

| Command | Action |
|---|---|
| `npm start` | Starts the server with `nodemon` for auto-reloading on changes |

### Frontend (`/frontend`)

| Command | Action |
|---|---|
| `npm run dev` | Launches the Vite development server with HMR |
| `npm run build` | Builds the client application for production into `dist/` |
| `npm run preview` | Locally previews the production build |
| `npm run lint` | Runs ESLint checks across frontend source files |

### Admin (`/admin`)

| Command | Action |
|---|---|
| `npm run dev` | Launches the Vite development server with HMR |
| `npm run build` | Builds the admin application for production into `dist/` |
| `npm run preview` | Locally previews the production build |
| `npm run lint` | Runs ESLint checks across admin source files |

---

## API Reference

All backend routes are mounted under `/api`.

### Authentication (`/api/user`)
- `POST /api/user/register` - Register a new customer (`username`, `email`, `password`)
- `POST /api/user/login` - Authenticate customer and obtain JWT token (`email`, `password`)

### Menu Items (`/api/items`)
- `GET /api/items` - Retrieve all available menu items
- `POST /api/items` - Create a new menu item with image upload (Multer)
- `DELETE /api/items/:id` - Remove a menu item by ID

### Shopping Cart (`/api/cart`) *[Protected: Bearer Token]*
- `GET /api/cart` - Get current user's cart items
- `POST /api/cart` - Add an item to the cart or increment quantity
- `PUT /api/cart/:id` - Update quantity for a specific cart entry
- `DELETE /api/cart/:id` - Remove an item from the cart
- `POST /api/cart/clear` - Clear all items from user's cart

### Orders (`/api/orders`)
- `POST /api/orders` *[Protected]* - Place a new order (COD or Stripe checkout)
- `GET /api/orders` *[Protected]* - Retrieve order history for authenticated user
- `GET /api/orders/:id` *[Protected]* - Retrieve a specific order by ID
- `PUT /api/orders/:id` *[Protected]* - Update order details
- `GET /api/orders/confirm` - Verify Stripe session completion
- `GET /api/orders/getall` - Retrieve all customer orders (Admin)
- `PUT /api/orders/getall/:id` - Update order status (Admin)

### Dining Reservations (`/api/bookings`)
- `POST /api/bookings` *[Protected]* - Submit a new table booking request
- `GET /api/bookings` *[Protected]* - Get bookings for the authenticated user
- `PUT /api/bookings/:id/cancel` *[Protected]* - Cancel an active table reservation
- `DELETE /api/bookings/:id` *[Protected]* - Delete a cancelled/declined booking from user history
- `GET /api/bookings/getall` - List all reservations (Admin)
- `PUT /api/bookings/getall/:id` - Approve or decline reservation with optional note (Admin)
- `DELETE /api/bookings/getall/:id` - Delete reservation entry (Admin)
- `DELETE /api/bookings/getall/clear-history` - Clear cancelled and declined booking records (Admin)

---

## Project Structure

```
FOODIEFRENZY/
├── .gitignore                   # Root Git ignore rules
├── LICENSE                      # MIT License
├── CONTRIBUTING.md              # Contribution guidelines
├── README.md                    # Project documentation
│
├── admin/                       # Restaurant Admin Dashboard (Vite + React)
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx              # Admin routing (/ , /list, /orders, /bookings)
│       ├── main.jsx
│       └── components/
│           ├── AddItems/        # Create food item & upload image
│           ├── ListItems/       # Menu catalog table & deletion
│           ├── Orders/          # Customer order management & status flow
│           ├── Bookings/        # Table reservation review & actions
│           └── Navbar/          # Admin header navigation
│
├── backend/                     # REST API Server (Node.js + Express 5)
│   ├── .env.example             # Environment variable template
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                # Express app entry point & route registration
│   ├── config/
│   │   └── db.js                # MongoDB connection handler
│   ├── controllers/             # Business logic handlers
│   │   ├── userController.js    # Registration and authentication
│   │   ├── itemController.js    # Menu catalog CRUD
│   │   ├── cartController.js    # Shopping cart operations
│   │   ├── orderController.js   # Order placement & Stripe sessions
│   │   └── bookingController.js # Table booking operations
│   ├── middleware/
│   │   └── auth.js              # JWT verification middleware
│   ├── modals/                  # Mongoose data schemas
│   │   ├── userModel.js
│   │   ├── item.js
│   │   ├── cartItem.js
│   │   ├── order.js
│   │   └── booking.js
│   ├── routes/                  # Express route routers
│   └── uploads/                 # Static uploaded dish images
│
└── frontend/                    # Customer Web App (Vite + React)
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx              # Main customer routing & protected routes
        ├── main.jsx
        ├── CartContext/         # Global shopping cart context & API sync
        ├── components/          # Reusable UI components & modals
        │   ├── Navbar/
        │   ├── Footer/
        │   ├── Banner/
        │   ├── Login/           # Login modal dialog
        │   ├── SignUp/          # Registration form
        │   ├── SpecialOffer/    # Promotional dishes carousel
        │   ├── OurMenu/         # Categorized menu grid & search
        │   ├── OurMenuHome/     # Featured dishes for landing page
        │   ├── CartPage/        # Cart breakdown & checkout link
        │   ├── Checkout/        # Delivery details & payment selection
        │   └── MyOredrsPage/    # Customer order tracking & history
        └── pages/               # Top-level page views
            ├── Home/
            ├── Menu/
            ├── AboutPage/
            ├── ContactPage/
            ├── Cart/
            ├── Checkout/
            ├── MyOredrs/
            ├── TableBooking/    # Dining reservation booking form
            ├── MyBookings/      # Customer table reservations
            └── VerifyPaymentPage/ # Stripe payment redirect handler
```

---

## Contributing

Contributions are welcome! Please read the [CONTRIBUTING.md](CONTRIBUTING.md) guide for details on our code of conduct, development setup, branching strategy, and pull request workflow.

---

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.
