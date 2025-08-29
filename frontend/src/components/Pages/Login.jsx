import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = ({ setUserRole }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://localhost:8001/login", credentials);

      // Log the full response in the console
      console.log("Login Response:", response.data);

      // Store token and role in localStorage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.data.role);
      console.log("role",response.data?.data.role)
      localStorage.setItem("profile", response.data.data.profile);
      setUserRole(response.data.data.role);

      alert("Login successful!");

      // Redirect based on role

      navigate(response.data.role === "admin" ? "/admin-dashboard" : "/");
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);
      setError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="relative w-full h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1465213932/photo/a3-a4-a5-3d-illustration-flyer-mock-up-with-front-and-back-standing-vertical-in-air-book.jpg?s=612x612&w=0&k=20&c=4L_3gdi7V4cpAHnM8Dcf_bxrqJ6jwhlUNHofCFKUe-M=')",
      }}
    >
      {/* Dark Overlay for better contrast */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Login Box */}
      <div className="relative w-full max-w-md p-6 bg-[#1E293B] bg-opacity-90 rounded-lg shadow-lg">
        <h2 className="text-2xl text-[#E0F2FE] font-semibold text-center mb-4">Login</h2>

        {/* Display error if exists */}
        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#E0F2FE]">Email</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md bg-gray-700 text-[#E0F2FE] focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-[#E0F2FE]">Password</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md bg-gray-700 text-[#E0F2FE] focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#38BDF8] text-gray-900 font-semibold py-2 rounded-md hover:bg-[#22D3EE] transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
