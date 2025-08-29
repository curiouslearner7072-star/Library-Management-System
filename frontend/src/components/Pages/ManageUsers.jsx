import axios from "axios";
import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 6;

    const loggedInUserRole = localStorage.getItem("role");

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await axios.get("http://localhost:8001/get-users", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setUsers(response.data.data);
        } catch (error) {
            console.error("Error fetching users", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === "all" || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * usersPerPage,
        currentPage * usersPerPage
    );

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            {/* Heading Section */}
            <div className="max-w-7xl mx-auto mb-6">
                <h1 className="text-4xl font-bold text-blue-700">👥 Manage Users</h1>
            </div>

            {/* Search & Filter Section */}
            <div className="max-w-7xl mx-auto bg-white p-4 rounded-lg shadow-sm mb-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">🔍 Search & Filter Users</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white shadow-sm w-full sm:w-1/2">
                        <IoSearch className="text-gray-500 mr-2 text-lg" />
                        <input
                            type="text"
                            placeholder="Search user by name..."
                            className="flex-grow outline-none text-sm"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <select
                        className="px-4 py-2 border border-gray-300 rounded-md bg-white shadow-sm text-sm w-full sm:w-1/3"
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                    >
                        <option value="all">All Roles</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                </div>
            </div>

            {/* Users Grid */}
            <div className="max-w-7xl mx-auto">
                {filteredUsers.length === 0 ? (
                    <p className="text-center text-gray-500">No users found.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {paginatedUsers.map((user) => (
                            <div
                                key={user._id}
                                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border border-gray-200"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="text-blue-500 text-5xl">
                                        <FaUserCircle />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
                                        <p className="text-gray-600 text-sm">{user.email}</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <span
                                        className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                                            user.role === "admin"
                                                ? "bg-green-200 text-green-800"
                                                : "bg-blue-100 text-blue-700"
                                        }`}
                                    >
                                        {user.role}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex justify-center space-x-2">
                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i}
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                            i + 1 === currentPage
                                ? "bg-blue-600 text-white"
                                : "bg-white text-blue-600 border border-blue-600"
                        }`}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ManageUsers;
