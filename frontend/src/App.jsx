import React, { useState, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Pages/Home";
import AdminDashboard from "./components/Pages/AdminDashboard";
import AddBook from "./components/AddBook";
import Login from "./components/Pages/Login";
import Signup from "./components/Pages/SignUp";
import AllBooks from "./components/Pages/AllBooks";
import Cart from "./components/Pages/Cart";
import Contact from "./components/Pages/Contact";
import BookDetails from "./components/Pages/BookDetails";
import ManageBook from "./components/Pages/ManageBook";
import ManageCategory from "./components/Pages/ManageCategory";
import ManageUsers from "./components/Pages/ManageUsers";
import PublicRouter from "./components/Routes/public.route";

const App = () => {
  const [userRole, setUserRole] = useState(localStorage.getItem("role") || null);

  
  const addToCart = useCallback((book) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    existingCart.push(book);
    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert(`${book.title} added to cart!`);
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicRouter />}>
          <Route index element={<Home />} />
          <Route path="all-books" element={<AllBooks />} />
          <Route path="book/:id" element={<BookDetails addToCart={addToCart} />} />
          <Route path="cart" element={<Cart />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login setUserRole={setUserRole} />} />
          <Route path="signup" element={<Signup />} />
          <Route path="add-book" element={<AddBook />} />
        </Route>

        {/* Admin Route */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-books" element={<ManageBook />} />
        <Route path="/manage-categories" element={<ManageCategory />} />
        <Route path="/manage-users" element={<ManageUsers />} />

      </Routes>
    </Router>
  );
};

export default App;
