import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Select,
  MenuItem,
  InputLabel,
  TextField,
  FormControl,
} from "@mui/material";
import { FaEdit, FaTrash } from "react-icons/fa";
import { DataGrid } from "@mui/x-data-grid";
import Box from "@mui/material/Box";

const ManageBook = () => {
  const [categories, setCategories] = useState([]);

  //  console.log("categoriescategories", categories);

  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [mode, setMode] = useState("list");

  const booksPerPage = 7;

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    stock: "",
    price: "",
  });

  useEffect(() => {
    fetchCategories();
    fetchBooks();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8001/get-categories");
      setCategories(res.data.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:8001/get-books");
      setBooks(res.data.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleInputChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !newBook.title ||
      !newBook.author ||
      !newBook.category ||
      !newBook.price ||
      !newBook.stock
    ) {
      alert("All fields are required!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", newBook.title);
      formData.append("author", newBook.author);
      formData.append("category", newBook.category);
      formData.append("description", newBook.description);
      formData.append("stock", newBook.stock);
      formData.append("price", newBook.price);

      if (selectedFile) {
        formData.append("thumbnail", selectedFile);
      }

      const headers = { "Content-Type": "multipart/form-data" };

      let response;
      if (editingBook) {
        response = await axios.put(
          `http://localhost:8001/update-book/${editingBook._id}`,
          formData,
          { headers }
        );
        alert("Book updated successfully!");
      } else {
        response = await axios.post("http://localhost:8001/add-book", formData, {
          headers,
        });
        alert("Book added successfully!");
      }

      if (response.status === 200 || response.status === 201) {
        resetForm();
        fetchBooks();
        setMode("list");
      } else {
        alert("Failed to save the book. Please try again.");
      }
    } catch (error) {
      console.error("Error saving book:", error);
      alert("An error occurred while saving the book.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete(`http://localhost:8001/delete-book/${id}`);
        alert("Book deleted successfully!");
        fetchBooks();
      } catch (error) {
        console.error("Error deleting book:", error);
      }
    }
  };

  const handleEdit = (book) => {
    const categoryId =
      typeof book.category === "object" ? book.category._id : book.category;

    setNewBook({
      _id: book._id,
      title: book.title,
      author: book.author,
      category: categoryId,
      description: book.description,
      stock: book.stock.toString(),
      price: book.price.toString(),
    });

    setSelectedFile(null);
    setEditingBook(book);
    setMode("form");
  };

  const resetForm = () => {
    setNewBook({
      title: "",
      author: "",
      category: "",
      description: "",
      stock: "",
      price: "",
    });
    setSelectedFile(null);
    setEditingBook(null);
  };

  const columns = [
    { field: "_id", headerName: "ID", flex: 1 },
    { field: "title", headerName: "Title", flex: 1.2 },
    { field: "author", headerName: "Author", flex: 1.2 },
    {
      field: "category", headerName: "Category", flex: 1,
      valueGetter: (params) => {

        const category = params.name;

        // console.log("mmmmmmmmmmmmmmmmm", params);

        if (typeof category === "object" && category?.name) return category.name;
        if (typeof category === "string") return category;
        return "N/A";
      },
    },
    { field: "stock", headerName: "Stock", width: 100 },
    { field: "price", headerName: "Price", width: 100 },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <div className="flex gap-2">
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={() => handleEdit(params.row)}
            startIcon={<FaEdit />}
          />
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => handleDelete(params.row._id)}
            startIcon={<FaTrash />}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">📚 Manage Books</h1>

      <div className="flex justify-center gap-4 mb-6">
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            resetForm();
            setMode("form");
          }}
        >
          ➕ Add New Book
        </Button>
        <Button variant="contained" color="success" onClick={() => setMode("list")}>
          🕮 View Book List
        </Button>
      </div>

      {/* Add/Edit Form */}
      {mode === "form" && (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
          <h3 className="text-2xl font-semibold text-center text-gray-800 mb-8">
            {editingBook ? "✏️ Edit Book" : "📖 Add New Book"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Book Title */}
            <div>
              <TextField
                name="title"
                label="📚 Book Title"
                variant="outlined"
                value={newBook.title}
                onChange={handleInputChange}
                fullWidth
              />
            </div>

            {/* Author */}
            <div className="mt-4">
              <TextField
                name="author"
                label="✍️ Author"
                variant="outlined"
                value={newBook.author}
                onChange={handleInputChange}
                fullWidth
              />
            </div>

            {/* Category */}
            <div className="mt-4">
              <FormControl fullWidth>
                <InputLabel id="category-label">Select Category</InputLabel>
                <Select
                  labelId="category-label"
                  id="category"
                  name="category"
                  label="Select Category"
                  value={newBook.category}
                  onChange={handleInputChange}
                >
                  {categories.map((category) => (
                    <MenuItem key={category._id} value={category._id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

            </div>

            {/* Stock and Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <TextField
                type="number"
                name="stock"
                label="📦 Stock"
                variant="outlined"
                value={newBook.stock}
                onChange={handleInputChange}
                fullWidth
              />
              <TextField
                type="number"
                name="price"
                label="💰 Price"
                variant="outlined"
                value={newBook.price}
                onChange={handleInputChange}
                fullWidth
              />
            </div>

            {/* Description */}
            <div className="mt-4">
              <TextField
                name="description"
                label="📝 Description"
                variant="outlined"
                value={newBook.description}
                onChange={handleInputChange}
                multiline
                rows={4}
                fullWidth
              />
            </div>

            {/* File Upload */}
            <div className="mt-4">
              <label className="block text-gray-600 mb-1 font-medium">📁 Upload Book Image</label>
              <input
                type="file"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg px-4 py-2"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-center mt-6">
              <Button
                type="submit"
                variant="contained"
                color={editingBook ? "warning" : "primary"}
                size="large"
                className="w-full md:w-1/3"
              >
                {editingBook ? "✅ Update Book" : "✅ Save Book"}
              </Button>
            </div>
          </form>
        </div>
      )}


      {/* Book List Table */}
      {mode === "list" && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-300 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center text-blue-800">📘 Book List</h2>

          {books.length > 0 ? (
            <Box sx={{ height: 500, width: "100%" }}>
              <DataGrid
                rows={books}
                getRowId={(row) => row._id}
                columns={columns}
                disableRowSelectionOnClick
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f1f5f9",
                    fontWeight: "bold",
                    fontSize: "16px",
                  },
                  "& .MuiDataGrid-row:hover": {
                    backgroundColor: "#f9fafb",
                  },
                }}
                initialState={{
                  pagination: {
                    paginationModel: {
                      pageSize: booksPerPage,
                    },
                  },
                }}
                pageSizeOptions={[booksPerPage]}
              />
            </Box>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">🚫 No books available right now.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageBook;
