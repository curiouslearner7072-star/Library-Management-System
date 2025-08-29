import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    image: null
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("password", formData.password);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append("profile", formData.image);

    try {
      const response = await axios.post("http://localhost:8001/sign-up", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Sign up successful", response.data);
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Signup failed");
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
      <div className="relative w-full max-w-md p-6 bg-[#1E293B] bg-opacity-90 rounded-lg shadow-lg">
        <h2 className="text-2xl text-[#E0F2FE] font-semibold text-center mb-4">Sign Up</h2>

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md bg-gray-700 text-[#E0F2FE]"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md bg-gray-700 text-[#E0F2FE]"
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md bg-gray-700 text-[#E0F2FE]"
          />
          <input
            type="text"
            name="contact"
            placeholder="Enter your contact number"
            value={formData.contact}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md bg-gray-700 text-[#E0F2FE]"
          />

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full p-2 border rounded-md bg-gray-700 text-[#E0F2FE]"
          />

          <button
            type="submit"
            className="w-full bg-[#38BDF8] text-gray-900 font-semibold py-2 rounded-md hover:bg-[#22D3EE]"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
