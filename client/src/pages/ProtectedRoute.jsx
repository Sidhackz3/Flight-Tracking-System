// client/src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user"); // stored after login

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
