import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Search from './pages/Search';
import Track from './pages/Track';
import Profile from './pages/Profile';

function Nav() {
  const navigate = useNavigate();
  async function logout() {
    await fetch('http://localhost:4000/api/auth/logout', { method: 'POST', credentials: 'include' });
    navigate('/login');
  }
  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <div className="flex gap-4 items-center">
        <Link to="/" className="font-bold">FlightTracker</Link>
        <Link to="/" className="text-sm">Home</Link>
        <Link to="/search" className="text-sm">Search</Link>
        <Link to="/track" className="text-sm">Track</Link>
        <Link to="/profile" className="text-sm">Profile</Link>
      </div>
      <div>
        <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
      </div>
    </nav>
  );
}

export default function App(){
  return (
    <div>
      <Nav />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/search" element={<Search/>} />
          <Route path="/track" element={<Track/>} />
          <Route path="/profile" element={<Profile/>} />
        </Routes>
      </div>
    </div>
  );
}
