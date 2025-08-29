import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/navbar";
import Footer from "../components/Footer/Footer";

const AdminLayout = () => {
  return (
    <>
      <Navbar />
      <h2>Admin Dashboard</h2>
      <Outlet /> 
      <Footer />
    </>
  );
};

export default AdminLayout;
