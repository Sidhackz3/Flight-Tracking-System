# Flight Tracking Server

## Quick start
- `cp .env.example .env` and edit `.env`
- `npm install`
- `npm run seed`  # creates sqlite DB and seed user
- `npm start`

Seed user:
- email: seed@local.test
- password: Seed@1234

Notes:
- The server provides auth endpoints and proxy endpoints for flight data.
- For production API keys, set FLIGHT_API_PROVIDER and FLIGHT_API_KEY in .env.
