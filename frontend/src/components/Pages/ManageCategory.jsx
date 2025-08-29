import React, { useState, useEffect } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import { Box, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", _id: null });
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("add");
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 7 });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8001/get-categories");
      setCategories(res.data?.data || []);
    } catch (err) {
      alert("Failed to load categories");
      console.error(err);
    }
  };

  const handleSave = async () => {
    if (!form.name.trim()) return alert("Category name is required!");
    setLoading(true);
    try {
      if (editMode) {
        await axios.put(`http://localhost:8001/update-category/${form._id}`, {
          name: form.name,
          description: form.description,
        });
        alert("Category updated");
      } else {
        await axios.post("http://localhost:8001/add-category", {
          name: form.name,
          description: form.description,
        });
        alert("Category added");
      }
      setForm({ name: "", description: "", _id: null });
      setEditMode(false);
      fetchCategories();
    } catch (err) {
      console.error(err);
      alert("Error saving category");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await axios.delete(`http://localhost:8001/delete-category/${id}`);
      fetchCategories();
      alert("Category deleted");
    } catch (err) {
      alert("Failed to delete category");
    }
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name, description: cat.description, _id: cat._id });
    setEditMode(true);
    setViewMode("add");
  };

  const columns = [
    { field: "name", headerName: "Category Name", flex: 1 },
    { field: "description", headerName: "Description", flex: 2 },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      sortable: false,
      renderCell: (params) => (
        <div className="flex gap-1">
          <IconButton color="primary" onClick={() => handleEdit(params.row)}>
            <EditIcon />
          </IconButton>
          <IconButton color="error" onClick={() => handleDelete(params.row._id)}>
            <DeleteIcon />
          </IconButton>
        </div>
      ),
    },
  ];

  const rows = categories.map((cat, index) => ({
    id: cat._id,
    _id: cat._id,
    name: cat.name,
    description: cat.description,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-sky-200 flex justify-center items-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white border border-gray-300 rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          📁 Manage Book Categories
        </h1>

        {/* Switch Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => {
              setViewMode("add");
              setEditMode(false);
              setForm({ name: "", description: "", _id: null });
            }}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              viewMode === "add"
                ? "bg-blue-600 text-white"
                : "bg-white text-black border border-gray-300"
            }`}
          >
            ➕ Add New Category
          </button>
          <button
            onClick={() => setViewMode("view")}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              viewMode === "view"
                ? "bg-indigo-600 text-white"
                : "bg-white text-black border border-gray-300"
            }`}
          >
            📄 View Categories
          </button>
        </div>

        {/* Add/Edit Form */}
        {viewMode === "add" && (
          <div className="bg-gray-50 border border-gray-200 shadow-inner rounded-xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              {editMode ? "✏️ Edit Category" : "➕ Add New Category"}
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Category Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <textarea
                placeholder="Category Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border border-gray-300 rounded-md p-3 h-24 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex justify-between">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className={`px-6 py-2 rounded-lg text-white font-semibold transition-all ${
                    loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-700"
                  }`}
                >
                  {loading ? "Saving..." : editMode ? "Update" : "Save"}
                </button>
                {editMode && (
                  <button
                    onClick={() => {
                      setEditMode(false);
                      setForm({ name: "", description: "", _id: null });
                    }}
                    className="px-6 py-2 rounded-lg border border-gray-400 text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* View Table */}
        {viewMode === "view" && (
          <Box sx={{ height: 500, width: "100%", backgroundColor: "white" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              getRowId={(row) => row._id}
              pagination
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              pageSizeOptions={[5, 10, 25]}
              disableRowSelectionOnClick
              sx={{
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#e0f2fe",
                  fontWeight: "bold",
                },
              }}
            />
          </Box>
        )}
      </div>
    </div>
  );
};

export default ManageCategory;
