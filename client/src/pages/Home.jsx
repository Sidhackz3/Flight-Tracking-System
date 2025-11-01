// client/src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import FlightCard from './FlightCard';

export default function Home() {
  const [pos, setPos] = useState(null);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!pos) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          p => setPos({ lat: p.coords.latitude, lon: p.coords.longitude }),
          err => setNote('Geolocation denied. Please search manually or allow geolocation.')
        );
      } else setNote('Geolocation not supported');
    }
  }, [pos]);

  useEffect(() => {
    async function fetchFlights() {
      if (!pos) return;
      setLoading(true);
      const q = new URLSearchParams({ lat: pos.lat, lon: pos.lon });
      const res = await fetch('http://localhost:4000/api/flights/nearby?' + q.toString(), { credentials: 'include' });
      const j = await res.json();
      setLoading(false);
      if (res.ok) {
        setFlights(j.flights || []);
        if (j.note) setNote(j.note);
      } else setNote(j.error || 'Failed to load flights');
    }
    fetchFlights();
  }, [pos]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 px-6 py-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-4 text-center">Flights Near You</h1>

      {note && <div className="mb-4 text-yellow-700 text-center">{note}</div>}
      {!pos && <div className="text-center">Waiting for location...</div>}
      {loading && <div className="text-center text-blue-600 font-semibold">Loading flights...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
        {flights.length === 0 && !loading && (
          <div className="p-6 text-center bg-white rounded-xl shadow-md text-gray-600">
            No nearby flights found. Try again later.
          </div>
        )}
        {flights.map((f, i) => (
          <FlightCard key={i} flight={f} />
        ))}
      </div>
    </div>
  );
}
