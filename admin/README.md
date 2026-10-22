# FoodieFrenzy - Admin Dashboard

The restaurant management portal for **FoodieFrenzy**, built with **React 19**, **Vite**, and **Tailwind CSS v4**.

---

## Features

- **Add Food Items**: Add new menu items with image uploads, categories, pricing, ratings, and descriptions.
- **Manage Menu**: View the full menu item catalog with one-click deletion.
- **Order Management**: Monitor live customer orders, view delivery addresses, customer contact info, and update order statuses (*Food Processing*, *Out for Delivery*, *Delivered*).
- **Table Booking Management**: Review customer dining reservations, approve or decline requests with notes, and clear reservation history.

---

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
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

The application will launch on [http://localhost:5174](http://localhost:5174) (or next available port).

> **Note**: Ensure the backend server is running on `http://localhost:4000` to process menu updates and fetch order/booking records.

### 3. Build for Production

```bash
npm run build
```

The production bundle will be output to the `dist/` folder.

### 4. Other Available Scripts

- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint checks across the admin codebase.
