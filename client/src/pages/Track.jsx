// client/src/pages/Track.jsx
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function Track() {
  const [flight, setFlight] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(
      "http://localhost:4000/api/flights/track/" + encodeURIComponent(flight),
      { credentials: "include" }
    );
    const j = await res.json();
    setData(j.flights || j);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200 p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
        Track a Flight
      </h1>

      <form
        onSubmit={submit}
        className="flex justify-center gap-3 mb-6 max-w-md mx-auto"
      >
        <input
          type="text"
          placeholder="Enter Flight No (e.g. AI101)"
          value={flight}
          onChange={(e) => setFlight(e.target.value)}
          className="flex-1 border p-2 rounded-lg shadow-sm"
          required
        />
        <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2">
          <FaSearch /> Track
        </button>
      </form>

      {loading && (
        <p className="text-center text-indigo-700 font-semibold mb-4">
          Fetching flight details...
        </p>
      )}

      <div className="max-w-3xl mx-auto">
        {Array.isArray(data) && data.length === 0 && !loading && (
          <div className="bg-white p-5 rounded-lg shadow text-center text-gray-600">
            No tracking data. Try again later.
          </div>
        )}
        {Array.isArray(data) &&
          data.map((f, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-lg shadow mb-3 hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg text-indigo-700">
                    {f.flight?.iata || f.flight_iata || "Unknown"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {f.flight_status || f.status}
                  </p>
                </div>
                <span className="text-xs text-gray-400">
                  {f.departure?.iata} → {f.arrival?.iata}
                </span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
