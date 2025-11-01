// client/src/pages/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkBase =
    "px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300";
  const active =
    "text-blue-700 border-b-2 border-blue-700";
  const normal =
    "text-gray-700 hover:text-blue-700 hover:border-b-2 hover:border-blue-300";

  return (
    <nav className="bg-white/95 backdrop-blur shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-extrabold text-blue-700 tracking-tight"
        >
          ✈️ FlightTracker
        </NavLink>

        {/* Links */}
        <div className="flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : normal}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : normal}`
            }
          >
            Search
          </NavLink>
          <NavLink
            to="/track"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : normal}`
            }
          >
            Track
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : normal}`
            }
          >
            Profile
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
