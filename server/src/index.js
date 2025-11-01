require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const fetch = require('node-fetch');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { db, init } = require('./db');

const app = express();
init();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!email || !password || !username) return res.status(400).json({ error: 'Missing fields' });
  const hash = await bcrypt.hash(password, 10);
  db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hash], function(err) {
    if (err) {
      return res.status(400).json({ error: 'User exists or invalid input' });
    }
    res.json({ success: true, userId: this.lastID });
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, row) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, row.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: row.id, email: row.email, username: row.username }, JWT_SECRET, { expiresIn: '8h' });
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
    res.json({ success: true, username: row.username, email: row.email });
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token').json({ success: true });
});

function authMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization && req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.user = data;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Flight proxy endpoints
const FLIGHT_PROVIDER = (process.env.FLIGHT_API_PROVIDER || 'OPENSKY').toUpperCase();
const AVIATION_KEY = process.env.FLIGHT_API_KEY || '';

async function findNearestAirport(lat, lon) {
  // Basic strategy: if using AVIATIONSTACK, use its nearest endpoint.
  // If OPENSKY, we will fallback to a simple heuristic: query a local airport list (not included).
  // For production, provide your API key and provider.
  if (FLIGHT_PROVIDER === 'AVIATIONSTACK' && AVIATION_KEY) {
    const url = `http://api.aviationstack.com/v1/airports?access_key=${AVIATION_KEY}&limit=100&lat=${lat}&lon=${lon}`;
    const r = await fetch(url);
    const j = await r.json();
    if (j.data && j.data.length) return j.data[0];
  }
  // Fallback: use OpenSky Nearby Airports (requires coordinates)
  // OpenSky provides a "nearest airports" endpoint via /airports?lat=&lon= but public API varies; to keep flexible, user may replace provider.
  return { iata: null, name: 'Nearest Airport (unknown)',icao:null };
}

app.get('/api/flights/nearby', authMiddleware, async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: 'lat & lon required' });
  try {
    const airport = await findNearestAirport(lat, lon);
    // For demo: fetch flights from OpenSky states/all and filter by origin/destination ICAO if available
    if (FLIGHT_PROVIDER === 'OPENSKY') {
      // OpenSky: https://opensky-network.org/api
      const openskyUrl = 'https://opensky-network.org/api/flights/aircraft?icao24=&begin=' + Math.floor(Date.now()/1000 - 6*3600) + '&end=' + Math.floor(Date.now()/1000);
      // Note: many OpenSky endpoints require authentication or are rate limited. We return a placeholder response prompting user to add a provider if necessary.
      return res.json({ airport, flights: [], note: 'OpenSky usage may require server-side credentials or elevated access; configure FLIGHT_API_PROVIDER to AVIATIONSTACK with a key for richer data.' });
    } else if (FLIGHT_PROVIDER === 'AVIATIONSTACK' && AVIATION_KEY) {
      // Example: fetch flights for airport iata if available
      // This is a simplistic request — users should consult provider docs for proper endpoints
      const iata = airport.iata || '';
      const url = `http://api.aviationstack.com/v1/flights?access_key=${AVIATION_KEY}&limit=100&dep_iata=${iata}&arr_iata=${iata}`;
      const r = await fetch(url);
      const j = await r.json();
      return res.json({ airport, flights: j.data || [] });
    } else {
      return res.json({ airport, flights: [], note: 'No configured flight provider or API key.' });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch flights', detail: e.message });
  }
});

app.get('/api/flights/search', authMiddleware, async (req, res) => {
  const { source, dest } = req.query;
  if (!source || !dest) return res.status(400).json({ error: 'source & dest required' });
  try {
    if (FLIGHT_PROVIDER === 'AVIATIONSTACK' && AVIATION_KEY) {
      const url = `http://api.aviationstack.com/v1/flights?access_key=${AVIATION_KEY}&dep_iata=${source}&arr_iata=${dest}&limit=100`;
      const r = await fetch(url);
      const j = await r.json();
      return res.json({ flights: j.data || [] });
    } else {
      return res.json({ flights: [], note: 'Flight provider not configured or does not support this query.' });
    }
  } catch (e) {
    res.status(500).json({ error: 'Failed to search flights' });
  }
});

app.get('/api/flights/track/:flightNumber', authMiddleware, async (req, res) => {
  const flightNumber = req.params.flightNumber;
  if (!flightNumber) return res.status(400).json({ error: 'flightNumber required' });
  try {
    if (FLIGHT_PROVIDER === 'AVIATIONSTACK' && AVIATION_KEY) {
      // Aviationstack supports flight status lookup by flight number
      const url = `http://api.aviationstack.com/v1/flights?access_key=${AVIATION_KEY}&flight_iata=${flightNumber}&limit=10`;
      const r = await fetch(url);
      const j = await r.json();
      return res.json({ flights: j.data || [] });
    } else {
      return res.json({ flights: [], note: 'Flight provider not configured or does not support tracking.' });
    }
  } catch (e) {
    res.status(500).json({ error: 'Failed to track flight' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log('Server listening on', PORT);
});
