import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function LogoutButton() {
  const { logout } = useAuth(); 
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  const handleLogout = async () => {
    setLoading(true);
    await logout(); 
    navigate("/login");
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center">
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-500 mb-2"
        >
          {error}
        </motion.p>
      )}
      <motion.button
        onClick={handleLogout}
        disabled={loading}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition disabled:opacity-50"
      >
        {loading ? "Logging out..." : "Logout"}
      </motion.button>
    </div>
  );
}
