# E-Commerce Full-Stack App

This workspace contains a minimal full-stack e-commerce application sample.

Folders:
- `backend/` Express + MongoDB API
- `frontend/` React + Vite + Tailwind UI

Quick setup

1. Backend

```bash
cd backend
npm install
# copy .env.example to .env and set MONGO_URI and JWT_SECRET
npm run dev
```

2. Frontend

```bash
cd frontend
npm install
# Optionally set VITE_API_URL in a .env file, default is http://localhost:5000/api
npm run dev
```

Notes
- Backend stores cart in-memory for demo; replace with DB for production.
- This scaffold implements JWT auth, role-based admin, product CRUD, cart, orders.
