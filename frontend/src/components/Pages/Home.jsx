import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [hasRedirected, setHasRedirected] = useState(
    sessionStorage.getItem("redirected") === "true"
  );

  useEffect(() => {
   
  }, [hasRedirected, navigate]);

  const handleExploreBooks = () => {
    // Navigate to "All Books" first
    navigate("/all-books");

    // After 3 seconds, navigate to "Login" (only if not redirected before)
    if (!hasRedirected) {
      setTimeout(() => {
        navigate("/login");
        sessionStorage.setItem("redirected", "true"); // Mark as redirected
        setHasRedirected(true);
      }, 3000);
    }
  };

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1637681068516-2b22116e68cf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fGJvb2tzfGVufDB8fDB8fHww')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-opacity-50"></div>

      {/* Animated Welcome Box */}
      <div
        className="relative bg-zinc-300 bg-opacity-90 shadow-2xl rounded-xl p-8 text-center max-w-lg z-10 animate-slide-in"
      >
        <h1 className="text-lg md:text-3xl font-semibold text-gray-700 mb-3">
          Welcome To</h1>
          <p className="font-bold text-5xl">Book Hub</p> 
        
        <p className="text-gray-700 text-lg md:text-xl font-medium">
          Feed Your Brain <br />
          <span className="text-black text-2xl md:text-3xl font-semibold">
            Grab A Book To Read
          </span>
        </p>
        <button
          onClick={handleExploreBooks}
          className="mt-6 px-6 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg 
                          hover:bg-yellow-600 transition-transform transform hover:scale-105 duration-300"
        >
          Explore Books
        </button>
      </div>
    </div>
  );
};

export default Home;
