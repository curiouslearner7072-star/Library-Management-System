import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { FiHome, FiBook, FiShoppingCart, FiMail } from "react-icons/fi";

const Footer = () => {
    return (
        <footer className="bg-sky-200 text-black py-6 px-6 md:px-14">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                
                {/* Column 1 - About */}
                <div>
                    <h3 className="text-2xl font-bold">📚 Book Hub</h3>
                    <p className="text-sm mt-2 text-gray-900">
                        Manage your books efficiently with our easy-to-use library system.
                    </p>
                </div>

                {/* Column 2 - Useful Links */}
                <div>
                    <h3 className="text-2xl font-bold">Quick Links</h3>
                    <ul className="mt-2 space-y-2 text-gray-900">
                        <li className="flex items-center justify-center md:justify-start space-x-2">
                            <FiHome /> <a href="/" className="hover:text-gray-700">Home</a>
                        </li>
                        <li className="flex items-center justify-center md:justify-start space-x-2">
                            <FiBook /> <a href="/all-books" className="hover:text-gray-700">All Books</a>
                        </li>
                        <li className="flex items-center justify-center md:justify-start space-x-2">
                            <FiShoppingCart /> <a href="/cart" className="hover:text-gray-700">Cart</a>
                        </li>
                        <li className="flex items-center justify-center md:justify-start space-x-2">
                            <FiMail /> <a href="/contact" className="hover:text-gray-700">Contact Us</a>
                        </li>
                    </ul>
                </div>

                {/* Column 3 - Contact Information */}
                <div>
                    <h3 className="text-2xl font-bold">Contact Us</h3>
                    <p className="text-sm mt-2 text-gray-900">📧 Email: support@bookhub.com</p>
                    <p className="text-sm text-gray-900">📞 Phone: +91 98765 43210</p>
                    <p className="text-sm text-gray-900">📍 Location: Mumbai, India</p>
                </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center space-x-6 mt-4">
                <a href="#" className="text-black hover:text-blue-600 text-xl"><FaFacebookF /></a>
                <a href="#" className="text-black hover:text-sky-500 text-xl"><FaTwitter /></a>
                <a href="#" className="text-black hover:text-pink-600 text-xl"><FaInstagram /></a>
                <a href="#" className="text-black hover:text-red-600 text-xl"><FaYoutube /></a>
            </div>

            {/* Copyright */}
            <div className="mt-5 text-center border-t border-gray-400 pt-3">
                <p className="text-base font-bold">&copy; {new Date().getFullYear()} Book Hub. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
