# Flight-Tracking-System

This repository contains a simple Flight Tracking System demo with:
- React (Vite) + Tailwind frontend
- Node.js + Express backend
- SQLite file-based DB (for auth only)
- Flight data proxied from a public provider (configure provider and API key in server/.env)

## Quick start

1. Unzip the archive.
2. Start server:
   ```
   cd server
   npm install
   cp .env.example .env
   # edit .env to set JWT_SECRET and optionally FLIGHT_API_PROVIDER and FLIGHT_API_KEY
   npm run seed
   npm start
   ```
3. Start client:
   ```
   cd ../client
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

Seed user: seed@local.test / Seed@1234

## Notes about Flight API
- By default the server uses OPENSKY as provider placeholder. For richer results, set FLIGHT_API_PROVIDER=AVIATIONSTACK and supply FLIGHT_API_KEY (sign up for a free key).
- The backend proxies requests to avoid exposing keys in the client.

## API endpoints (examples)
- POST /api/auth/register  { username, email, password }
- POST /api/auth/login     { email, password }
- POST /api/auth/logout
- GET  /api/flights/nearby?lat={}&lon={}
- GET  /api/flights/search?source={}&dest={}
- GET  /api/flights/track/:flightNumber

See server/README.md for more.
