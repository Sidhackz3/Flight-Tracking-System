// client/src/pages/Profile.jsx
import React from "react";
import { FaUserCircle } from "react-icons/fa";

export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-6 rounded-xl shadow-lg text-center">
        <FaUserCircle className="text-6xl text-green-600 mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-green-700 mb-2">User Profile</h2>
        <p className="text-gray-600 mb-4">
          This demo stores authentication in a local SQLite DB on the server.
        </p>
        <div className="bg-green-50 p-3 rounded-lg text-sm text-green-800">
          <p>
            Use <b>seed@local.test</b> / <b>Seed@1234</b> or register a new
            account to access full features.
          </p>
        </div>
      </div>
    </div>
  );
}
