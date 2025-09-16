import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-lg p-10 max-w-lg w-full text-center"
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 text-red-600 rounded-full p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01M12 19c3.866 0 7-3.134 
                   7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7z"
              />
            </svg>
          </div>
        </div>

        {/* Title + Message */}
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Access Denied
        </h1>
        <p className="text-gray-600 text-sm mb-8">
          You don’t have permission to view this page.  
          Please contact your administrator if you believe this is a mistake.
        </p>

        {/* Actions */}
        <div className="flex flex-col space-y-3">
          <Link
            to="/"
            className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Back to Home
          </Link>
          <Link
            to="/login"
            className="w-full py-2 px-4 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition"
          >
            Login with another account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
