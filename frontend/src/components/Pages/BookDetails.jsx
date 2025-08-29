import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [filepath, setFilepath] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8001/get-book/${id}`)
      .then((response) => {
        console.log("Fetched book details:", response.data);
        setBook(response.data?.data);
        setFilepath(response.data?.filepath);
      })
      .catch((error) => {
        console.error("Error fetching book details:", error.message);
      });
  }, [id]);
  const user = localStorage.getItem("token");
  console.log("user",user)
  const addToCart = async () => {
    // const user = JSON.parse(localStorage.getItem("user")); // Retrieve user again for safety
  
    if (!user) {
      alert("Please log in to add items to the cart!");
      return;
    }
  
    if (!book) {
      console.error("Book data is missing!");
      return;
    }
  
    try {
      console.log("Adding book to cart:", book._id);
      await axios.post(
        "http://localhost:8001/add-item",
        { bookId: book._id }, 
        { headers: { Authorization: `Bearer ${user}` } }
      );
  
      alert("Book added to cart!");
      navigate("/cart");
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  if (!book) {
    return <p className="text-center text-gray-500 text-lg animate-pulse">Loading book details...</p>;
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-300 via-pink-200 to-blue-300 p-6">
    <div className="bg-white border border-gray-900 rounded-lg overflow-hidden w-full max-w-5xl flex flex-col md:flex-row">

        
        {/* Book Image Section */}
        <div className="md:w-1/2 relative flex flex-col items-center p-4 mt-5">
          <div className="w-full h-full bg-gray-200 overflow-hidden rounded-lg shadow-lg max-w-xs md:max-w-md h-auto">
            <img
              src={`${filepath}/${book.thumbnail}`}
              alt={book.title}
              className="w-100 h-90 m-7  object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>

        {/* Book Details Section */}
        <div className="p-6 flex flex-col justify-between md:w-1/2">
          <h2 className="text-4xl font-extrabold text-gray-900">{book.title}</h2>
          <p className="text-gray-600 mt-2 text-lg">
            By <span className="font-semibold text-blue-600">{book.author}</span>
          </p>
          
          {/* Scrollable Description */}
          <div className="mt-4 h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 p-2 border rounded-lg bg-gray-100">
            <p className="text-gray-700 leading-relaxed">{book.description}</p>
          </div>

          <p className="text-3xl font-bold mt-4 text-green-600">${book.price}</p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">

            {/* Add to Cart Button */}
            <button
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-md shadow-md transform hover:scale-105 hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
              onClick={addToCart} 
            >
              🛒 Add to Cart
            </button>

            {/* Back Button */}
            <button
              className="w-full sm:w-auto px-6 py-3 bg-gray-500 text-white font-semibold rounded-md shadow-md hover:bg-gray-700 transition-all duration-300"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
