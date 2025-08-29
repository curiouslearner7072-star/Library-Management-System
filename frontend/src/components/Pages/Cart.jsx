import React, { useEffect, useState } from "react";
import axios from "axios";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [filepath, setFilepath] = useState("");
  const [showPaymentSection, setShowPaymentSection] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "", expiryDate: "", cvv: "", name: "", upiId: "", bank: ""
  });
  const [address, setAddress] = useState({
    fullName: "", street: "", city: "", state: "", pincode: "", mobile: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    if (!token) return;
    try {
      const response = await axios.get("http://localhost:8001/get-Cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(response.data.data || []);
      setFilepath(response.data.filepath || "");
    } catch (error) {
      console.error("Error fetching cart:", error.response?.data?.message || error.message);
    }
  };

  const updateQuantity = async (itemId, type) => {
    try {
      await axios.put(
        `http://localhost:8001/update-item/${itemId}?type=${type}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error.response?.data?.message || error.message);
    }
  };

  const removeItem = async (itemId) => {
    try {
      await axios.delete(`http://localhost:8001/delete-item/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCart();
    } catch (error) {
      console.error("Error removing item:", error.response?.data?.message || error.message);
    }
  };

  const getTotalPrice = () =>
    cart.reduce((total, item) => total + item.book.price * item.quantity, 0).toFixed(2);

  const handlePaymentChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePaymentSubmit = () => {
    alert(`Payment of ₹${getTotalPrice()} successful via ${paymentMethod.toUpperCase()}!`);
    setOrderPlaced(true);
    setShowPaymentSection(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-100 to-blue-200 p-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">🛒 Your Book Cart</h2>

        {cart.length === 0 && !orderPlaced && (
          <p className="text-center text-gray-700 text-lg">Your cart is empty.</p>
        )}

        {/* ✅ Cart List */}
        {cart.length > 0 && !orderPlaced && (
          <>
            <div className="bg-white shadow-xl rounded-xl overflow-hidden">
              <table className="min-w-full text-sm md:text-base">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left p-4">Book</th>
                    <th className="text-left p-4">Author</th>
                    <th className="text-left p-4">Price</th>
                    <th className="text-center p-4">Quantity</th>
                    <th className="text-center p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item._id} className="border-t">
                      <td className="p-4 flex items-center gap-4">
                        <img
                          src={`${filepath}/${item.book.thumbnail}`}
                          alt={item.book.title}
                          className="w-14 h-18 object-cover rounded-lg shadow"
                        />
                        <span>{item.book.title}</span>
                      </td>
                      <td className="p-4">{item.book.author}</td>
                      <td className="p-4 text-green-600 font-semibold">₹{item.book.price}</td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            className="px-3 py-1 rounded-full bg-gray-300 hover:bg-gray-400"
                            onClick={() => updateQuantity(item._id, "desc")}
                            disabled={item.quantity === 1}
                          >-</button>
                          <span>{item.quantity}</span>
                          <button
                            className="px-3 py-1 rounded-full bg-gray-300 hover:bg-gray-400"
                            onClick={() => updateQuantity(item._id, "inc")}
                            disabled={item.quantity === 10}
                          >+</button>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
                          onClick={() => removeItem(item._id)}
                        >Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 text-center text-xl font-semibold">
              Total: <span className="text-green-600">₹{getTotalPrice()}</span>
            </div>

            <div className="text-center mt-4">
              <button
                onClick={() => setShowPaymentSection(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}

        {/* ✅ Payment Section */}
        {showPaymentSection && !orderPlaced && cart.length > 0 && (
          <div className="mt-10 bg-white p-6 rounded-xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Shipping & Payment</h3>

            {/* Address */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {Object.keys(address).map((key) => (
                <input
                  key={key}
                  name={key}
                  placeholder={key.replace(/([A-Z])/g, " $1")}
                  onChange={handleAddressChange}
                  className="p-3 border rounded-lg w-full"
                />
              ))}
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <h4 className="font-semibold mb-2">Select Payment Method</h4>
              <div className="space-y-2">
                {["card", "UPI", "netbanking", "cod"].map((method) => (
                  <label key={method} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="capitalize">{method === "cod" ? "Cash on Delivery" : method}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            {paymentMethod === "card" && (
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input type="text" name="cardNumber" placeholder="Card Number" value={paymentDetails.cardNumber} onChange={handlePaymentChange} className="p-3 border rounded-lg" />
                <input type="text" name="name" placeholder="Name on Card" value={paymentDetails.name} onChange={handlePaymentChange} className="p-3 border rounded-lg" />
                <input type="text" name="expiryDate" placeholder="Expiry Date (MM/YY)" value={paymentDetails.expiryDate} onChange={handlePaymentChange} className="p-3 border rounded-lg" />
                <input type="text" name="cvv" placeholder="CVV" value={paymentDetails.cvv} onChange={handlePaymentChange} className="p-3 border rounded-lg" />
              </div>
            )}

            {paymentMethod === "upi" && (
              <input type="text" name="upiId" placeholder="Enter UPI ID" value={paymentDetails.upiId} onChange={handlePaymentChange} className="p-3 border rounded-lg w-full mb-4" />
            )}

            {paymentMethod === "netbanking" && (
              <select name="bank" value={paymentDetails.bank} onChange={handlePaymentChange} className="p-3 border rounded-lg w-full mb-4">
                <option value="">Select Bank</option>
                <option value="SBI">SBI</option>
                <option value="HDFC">HDFC</option>
                <option value="ICICI">ICICI</option>
                <option value="AXIS">AXIS</option>
              </select>
            )}

            {paymentMethod === "cod" && (
              <p className="text-gray-700 font-medium mb-4">You will pay ₹{getTotalPrice()} upon delivery.</p>
            )}

            <button
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              onClick={handlePaymentSubmit}
            >
              Pay ₹{getTotalPrice()} Now
            </button>
          </div>
        )}

        {/* ✅ Order Confirmation */}
        {orderPlaced && (
          <div className="mt-10 bg-white p-6 rounded-xl shadow-xl text-center">
            <h3 className="text-2xl font-bold text-green-600 mb-2">✅ Order Placed!</h3>
            <p className="text-gray-700 mb-4">Thank you! Your books will be delivered shortly.</p>
            <p className="text-gray-800 font-medium">Total Items: {cart.length}</p>
            <p className="text-gray-800 font-medium">Amount Paid: ₹{getTotalPrice()}</p>
            <p className="text-gray-800 font-medium">Payment Method: {paymentMethod.toUpperCase()}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
