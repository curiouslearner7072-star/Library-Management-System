import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [path, setPath] = useState("");
  const [showAll, setShowAll] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:8001/get-books")
      .then((response) => {
        setBooks(response.data?.data || []);
        setPath(response.data?.filepath);
      })
      .catch((error) => {
        console.error("Error fetching books:", error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleViewMore = () => {
    if (!token) {
      navigate("/signup");
    } else {
      setShowAll(true);
    }
  };

  const visibleBooks = showAll || token ? books : books.slice(0, 8);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-300 via-pink-200 to-blue-300 p-6 flex flex-col items-center">
      <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-fadeIn">📚 All Books</h2>

      {loading ? (
        <p className="text-center text-gray-600 text-lg animate-pulse">Loading books...</p>
      ) : (
        <>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6">
            {visibleBooks.map((book) => (
              <div
                key={book._id}
                className="relative bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-gray-200 hover:border-blue-400 flex flex-col"
              >
                <div className="w-full h-40 overflow-hidden flex justify-center mt-4">
                  <img
                    src={`${path}/${book.thumbnail}`}
                    alt={book.title}
                    className="object-contain h-full w-full transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-800">{book.title}</h3>
                  <p className="text-gray-600 mt-1">By <span className="font-semibold text-blue-600">{book.author}</span></p>
                  <p className="text-sm text-gray-500 mt-1">Category: {typeof book.category === "object" ? book.category.name : book.category}</p>
                  <p className="text-lg font-bold mt-2 text-green-600">${book.price}</p>
                  <p className={`text-sm font-semibold mt-1 ${book.status === "available" ? "text-green-600" : "text-red-600"}`}>
                    {book.status}
                  </p>

                  <Link
                    to={`/book/${book._id}`}
                    className="block mt-auto bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center py-2 rounded-md shadow-md transform hover:scale-105 transition-all duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {!showAll && books.length > 8 && (
            <button
              onClick={handleViewMore}
              className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition duration-300"
            >
              View More Books
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default AllBooks;
