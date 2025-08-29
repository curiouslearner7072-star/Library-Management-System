import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const userRole = localStorage.getItem("role");

  return userRole === "admin" ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
