import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function DashboardHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    bookmarks: 4,
    applications: 1,
    viewed: 12,
  });

  return (
    <motion.div
      className="min-h-screen bg-gray-50 py-12 px-4 sm:px-8 lg:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Welcome Section */}
      <motion.section
        className="max-w-4xl mx-auto mb-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-extrabold text-gray-900">
          Welcome back{user ? `, ${user.fullName}` : ""} 👋
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Here’s a snapshot of your journey so far.
        </p>
      </motion.section>

      {/* Stats Cards */}
      <section className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Bookmarked", value: stats.bookmarks },
          { label: "Applications Sent", value: stats.applications },
          { label: "Opportunities Viewed", value: stats.viewed },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white border rounded-2xl p-6 shadow-md hover:shadow-lg transition text-center"
          >
            <div className="text-4xl font-extrabold text-blue-600">{s.value}</div>
            <div className="text-gray-600 mt-2">{s.label}</div>
          </motion.div>
        ))}
      </section>

      {/* Quick Action */}
      <motion.section
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Action</h2>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block">
          <Link
            to="/opportunities-page"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Browse Opportunities
          </Link>
        </motion.div>
      </motion.section>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-500 py-6">
        © {new Date().getFullYear()} Firstern
      </footer>
    </motion.div>
  );
}
