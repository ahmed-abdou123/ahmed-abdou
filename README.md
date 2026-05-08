# E-business Starter Project

This starter scaffolds a B2C marketplace project using:
- React frontend with Vite
- Node.js + Express backend
- MongoDB database
- JWT authentication
- Cart management
- Product search

## Structure

- `backend/` — Express API, MongoDB integration, authentication, cart endpoints
- `frontend/` — React UI with login/register/cart pages and product search

## Run locally

1. Install dependencies
   - `cd backend && npm install`
   - `cd frontend && npm install`

2. Configure environment
   - Copy `backend/.env.example` to `backend/.env`
   - Set `MONGO_URI` and `JWT_SECRET`

3. Start backend
   - `cd backend && npm run dev`

4. Start frontend
   - `cd frontend && npm run dev`

## Features

- Product search with keyword matching
- User registration and login
- Protected cart endpoints with JWT
- Add/update/remove items in cart

## Notes

- The backend seeds sample products automatically if the collection is empty.
- Frontend stores auth tokens in `localStorage` for API requests.
- Use the cart page to review and manage items before checkout.
