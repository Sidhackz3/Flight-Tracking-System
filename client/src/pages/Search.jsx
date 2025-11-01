// client/src/pages/Search.jsx
import React, { useState } from "react";
import { FaPlaneDeparture, FaPlaneArrival } from "react-icons/fa";

export default function Search() {
  const [source, setSource] = useState("");
  const [dest, setDest] = useState("");
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);

  async function search(e) {
    e.preventDefault();
    setLoading(true);
    const q = new URLSearchParams({ source, dest });
    const res = await fetch(
      "http://localhost:4000/api/flights/search?" + q.toString(),
      { credentials: "include" }
    );
    const j = await res.json();
    setFlights(j.flights || []);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Search Flights
      </h1>

      <form
        onSubmit={search}
        className="flex flex-col sm:flex-row justify-center gap-3 mb-6 max-w-xl mx-auto"
      >
        <div className="relative flex-1">
          <FaPlaneDeparture className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Source IATA (e.g. DEL)"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full border p-2 pl-9 rounded-lg shadow-sm"
            required
          />
        </div>
        <div className="relative flex-1">
          <FaPlaneArrival className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Destination IATA (e.g. BOM)"
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="w-full border p-2 pl-9 rounded-lg shadow-sm"
            required
          />
        </div>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Search
        </button>
      </form>

      {loading && (
        <p className="text-center text-blue-700 font-semibold mb-4">
          Fetching flights...
        </p>
      )}

      <div className="grid gap-4 max-w-4xl mx-auto">
        {flights.length === 0 && !loading && (
          <div className="bg-white p-5 rounded-lg shadow text-center text-gray-600">
            No flights found. Try different route.
          </div>
        )}
        {flights.map((f, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-lg shadow hover:shadow-md transition"
          >
            <div className="flex justify-between">
              <div>
                <h3 className="font-bold text-lg text-blue-700">
                  {f.flight?.iata || f.flight_iata || "Unknown"}
                </h3>
                <p className="text-sm text-gray-500">
                  {f.departure?.iata} → {f.arrival?.iata}
                </p>
              </div>
              <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                {f.flight_status || f.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
