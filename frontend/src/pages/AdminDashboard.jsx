// src/pages/AdminDashboard.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, Outlet } from "react-router-dom";
import { FiMenu, FiUser, FiSettings, FiPlus, FiBell, FiSearch, FiTrash, FiHome } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.div
        animate={{ width: sidebarOpen ? 250 : 64 }}
        className="bg-white border-r border-gray-200 flex flex-col transition-all duration-300"
        style={{ minHeight: 729 }} // Fixed height
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <span className={`font-bold text-lg ${!sidebarOpen && "hidden"}`}>Admin Panel</span>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <FiMenu size={20} />
          </button>
        </div>

        {/* Sidebar nav */}
        <nav className="flex-1 px-2 space-y-2 overflow-y-auto">
          <Link to="/admin" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
            <FiHome />
            {sidebarOpen && <span className="ml-2">Dashboard Home</span>}
          </Link>

          <Link to="/admin/add" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
            <FiPlus />
            {sidebarOpen && <span className="ml-2">Add Internship</span>}
          </Link>

          <Link to="/admin/remove" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
            <FiTrash />
            {sidebarOpen && <span className="ml-2">Remove Internship</span>}
          </Link>

          <Link to="/admin/add-admin" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
            <FiUser />
            {sidebarOpen && <span className="ml-2">Add Admin</span>}
          </Link>

          <Link to="/admin/settings" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
            <FiSettings />
            {sidebarOpen && <span className="ml-2">Settings</span>}
          </Link>
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b bg-white">
          <div className="flex items-center space-x-4">
            <FiSearch className="text-gray-500" />
            <input
              className="border rounded-md px-2 py-1 w-64 max-w-full"
              placeholder="Search..."
            />
          </div>

          <div className="flex items-center space-x-4">
            <FiBell />
            <div className="flex items-center space-x-2">
              <FiUser />
              <span className="font-semibold">{user?.fullName || "Admin"}</span>
            </div>

            {/* Logout button */}
            {user && (
              <motion.button
                onClick={logout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Logout
              </motion.button>
            )}
          </div>
        </div>

        {/* Main view */}
        <div className="p-4 flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
