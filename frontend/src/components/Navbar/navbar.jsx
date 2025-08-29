import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const links = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/all-books" },
    { title: "Cart", link: "/cart" },
    { title: "Contact", link: "/contact" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Get user role from localStorage
  const userRole = localStorage.getItem("role");
  const profile = localStorage.getItem("profile");

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("profile");
    navigate("/login");
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-sky-100 border-gray-200 dark:bg-gray-900 shadow-md relative z-50">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3">
          <img
            src="https://cdn-icons-gif.flaticon.com/12743/12743777.gif"
            className="h-8 ml-6"
            alt="Book Hub Logo"
          />
          <span className="self-center text-2xl font-bold dark:text-white">
            Book Hub
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 w-10 h-10 text-gray-700 rounded-lg hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 focus:outline-none"
        >
          {isMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>

        
        <div
          className={`${
            isMenuOpen
              ? "fixed inset-0 bg-sky-200 bg-opacity-95 flex flex-col items-center justify-center z-40"
              : "hidden"
          } md:flex md:w-auto md:static md:bg-transparent md:z-auto`}
        >
          <ul className="font-bold flex flex-col md:flex-row md:space-x-6 text-center md:text-left">
            {links.map((item) => (
              <li key={item.title}>
                <Link
                  to={item.link}
                  onClick={() => setIsMenuOpen(false)} // Close menu on mobile click
                  className="block py-2 px-6 text-gray-900 md:text-gray-900 dark:md:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>

          {/* Close button for mobile menu */}
          {isMenuOpen && (
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-gray-900 text-3xl md:hidden"
            >
              &times;
            </button>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative md:block z-50" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center space-x-2 text-gray-900 dark:text-white focus:outline-none"
          >
            <img
              className="w-10 h-10 rounded-full"
              src="https://cdn-icons-gif.flaticon.com/11186/11186790.gif"
              alt="User Profile"
            />
          </button>

          {/* Profile Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black/5 z-50">
              {userRole ? (
                <>
                  {userRole === "admin" && (
                    <Link
                      to="/admin-dashboard"
                      className="block px-4 py-2 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block px-4 py-2 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    className="block px-4 py-2 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
