import React, { useState } from "react";
import axios from "axios";

const AddBook = ({ fetchBooks }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    price: "",
    stock: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Unauthorized: Please log in.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8001/add-book", book, {
        headers: { Authorization: token },
      });

      setMessage(res.data.message);
      setBook({ title: "", author: "", description: "", category: "", price: "", stock: "" });
      fetchBooks(); // Refresh book list
    } catch (error) {
      setError(error.response?.data?.message || "Error adding book");
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Add New Book</h2>
      {message && <p className="text-green-500">{message}</p>}
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded-md"
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded-md"
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={book.description}
          onChange={handleChange}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded-md"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={book.price}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded-md"
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={book.stock}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded-md"
        />
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;
