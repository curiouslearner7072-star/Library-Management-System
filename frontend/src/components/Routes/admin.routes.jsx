import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute"; 

import AdminLayout from "./admin.layout"; 
import AdminDashboard from "../components/Pages/AdminDashboard";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* Protect all admin pages */}
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
