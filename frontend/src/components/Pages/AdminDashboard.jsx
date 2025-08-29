import React, { useState } from "react";
import ManageCategory from "./ManageCategory";
import ManageBook from "./ManageBook";
import ManageUsers from "./ManageUsers";
import { IoMenu } from "react-icons/io5";
import { FaBook, FaTags, FaUsers, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("books");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-sky-200 text-black p-6 transform transition-transform duration-300 ease-in-out z-50 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

        <ul>
          <li
            className={`flex items-center gap-2 p-3 font-bold rounded cursor-pointer mb-2 transition duration-200 ${
              activeTab === "books" ? "bg-blue-500 text-white" : "hover:bg-blue-300"
            }`}
            onClick={() => {
              setActiveTab("books");
              setSidebarOpen(false);
            }}
          >
            <FaBook /> Manage Books
          </li>
          <li
            className={`flex items-center gap-2 p-3 font-bold rounded cursor-pointer mb-2 transition duration-200 ${
              activeTab === "categories" ? "bg-blue-500 text-white" : "hover:bg-blue-300"
            }`}
            onClick={() => {
              setActiveTab("categories");
              setSidebarOpen(false);
            }}
          >
            <FaTags /> Manage Categories
          </li>
          <li
            className={`flex items-center gap-2 p-3 font-bold rounded cursor-pointer mb-2 transition duration-200 ${
              activeTab === "users" ? "bg-blue-500 text-white" : "hover:bg-blue-300"
            }`}
            onClick={() => {
              setActiveTab("users");
              setSidebarOpen(false);
            }}
          >
            <FaUsers /> Manage Users
          </li>
        </ul>

        <button
          onClick={handleBackToHome}
          className="mt-8 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded w-full transition"
        >
          <FaArrowLeft /> Back to Home
        </button>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-blue-600 text-white p-4 flex justify-between items-center z-40">
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <IoMenu size={30} />
        </button>
        <h2 className="text-xl font-bold">Admin Dashboard</h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 mt-16 md:mt-0 transition-all duration-500 ease-in-out animate-fade-in">
        {activeTab === "books" && (
          <div className="animate-fade-in">
            <ManageBook />
          </div>
        )}
        {activeTab === "categories" && (
          <div className="animate-fade-in">
            <ManageCategory />
          </div>
        )}
        {activeTab === "users" && (
          <div className="animate-fade-in">
            <ManageUsers />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
