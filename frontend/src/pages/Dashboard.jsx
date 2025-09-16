import { useState } from "react";
import { hasWarned, motion } from "framer-motion";
import { Link, Outlet } from "react-router-dom";
import { FiHome, FiMenu, FiSearch, FiBell, FiUser, FiFileText, FiBookmark, FiSettings } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import LogoutButton from "../components/LogoutButton";


export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();

  {user && <LogoutButton />}

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.div
        animate={{ width: sidebarOpen ? 240 : 64 }}
        className="bg-white border-r border-gray-200 flex flex-col transition-all duration-300"
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between p-4">
          <span className={`font-bold text-lg ${!sidebarOpen && "hidden"}`}>Dashboard</span>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <FiMenu size={20} />
          </button>
        </div>

        {/* Sidebar nav */}
        <nav className="flex-1 px-2 space-y-2">
          <Link
            to="/dashboard/"
            className="flex items-center p-2 hover:bg-gray-100 rounded-md"
          >
            <FiHome />
            {sidebarOpen && <span className="ml-2">Dashboard Home</span>}
          </Link>

          <Link
            to="/dashboard/applications"
            className="flex items-center p-2 hover:bg-gray-100 rounded-md"
          >
            <FiFileText />
            {sidebarOpen && <span className="ml-2">My Applications</span>}
          </Link>

          <Link
            to="/dashboard/bookmarks"
            className="flex items-center p-2 hover:bg-gray-100 rounded-md"
          >
            <FiBookmark />
            {sidebarOpen && <span className="ml-2">Bookmarks</span>}
          </Link>

          <Link
            to="/dashboard/settings"
            className="flex items-center p-2 hover:bg-gray-100 rounded-md"
          >
            <FiSettings />
            {sidebarOpen && <span className="ml-2">Settings</span>}
          </Link>
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b bg-white">
          {/* Left: Search */}
          <div className="flex items-center space-x-4">
            <FiSearch className="text-gray-500" />
            <input
              className="border rounded-md px-2 py-1"
              placeholder="Search..."
            />
          </div>

          {/* Right: Notifications, user, logout */}
          <div className="flex items-center space-x-4">
            <FiBell />
            {/* User info */}
            <div className="flex items-center space-x-2">
              <FiUser />
              <span className="font-semibold">{user?.fullName || "User"}</span>
            </div>

            {/* Logout */}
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
