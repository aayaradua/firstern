// src/pages/VCheckEmail.jsx
import { motion } from "framer-motion";
import Logo from "../assets/firstern-logo.png";
import { Link } from "react-router-dom";

export default function CheckEmail() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 text-center"
      >
        {/* Logo */}
        <img src={Logo} alt="Logo" className="mx-auto w-14 h-14 mb-4" />

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Check your email 📬
        </h2>
        <p className="text-gray-600 text-sm mb-6">
          We've sent a verification link to your email. Click the link to verify your account.
        </p>

        {/* Optional button to resend verification */}
        <Link
          to="/resend-verification"
          className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Resend Email
        </Link>

        {/* Back to login */}
        <p className="text-gray-600 text-sm mt-6">
          Already verified?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
