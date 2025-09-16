import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Logo from "../assets/firstern-logo.png";
import { useAuth } from "../context/AuthContext";
import { useBookmarks } from "../context/BookmarkContext";
import { fetchAllOpportunities } from "../api/Admin";

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const navigate = useNavigate();
  const { user } = useAuth();
  const { bookmarks, addBookmark, removeBookmark } = useBookmarks();

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const res = await fetchAllOpportunities();
      setOpportunities(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch opportunities", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async (opportunityId) => {
    if (!user) return navigate("/login");

    const isBookmarked = bookmarks.some((b) => b._id === opportunityId);
    try {
      if (isBookmarked) {
        await removeBookmark(opportunityId);
      } else {
        await addBookmark(opportunityId);
      }
    } catch (err) {
      console.error("Bookmark toggle failed", err);
      alert("Failed to update bookmark. Try again.");
    }
  };

  const filtered = opportunities.filter(
    (opp) =>
      opp.title.toLowerCase().includes(search.toLowerCase()) ||
      opp.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Firstern Logo" className="h-9 w-9" />
          <span className="text-xl font-bold text-gray-900">Firstern</span>
        </div>
        <nav className="flex gap-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
          <Link to="/about" className="text-gray-600 hover:text-blue-600">About</Link>
          <Link to="/contact" className="text-gray-600 hover:text-blue-600">Contact</Link>
        </nav>
        <div className="flex gap-2">
          <Link to="/login" className="px-4 py-1 text-gray-700 hover:text-blue-600 font-medium">Login</Link>
          <Link to="/register" className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Sign Up</Link>
        </div>
      </header>

      {/* Search */}
      <section className="px-6 py-4 bg-white border-b border-gray-100 sticky top-16 z-10">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-3 items-center">
          <input
            type="text"
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
          />
          <select className="px-3 py-2 border rounded-lg">
            <option>Sort: Newest</option>
            <option>Closing Soon</option>
            <option>Most Popular</option>
          </select>
        </div>
      </section>

      {/* Opportunities */}
      <main className="max-w-5xl mx-auto flex-1 px-6 py-8">
        <motion.h1
          className="text-3xl font-bold mb-6 text-gray-900"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Internship Opportunities
        </motion.h1>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No opportunities found.</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((opp) => {
              const id = String(opp._id);
              const isBookmarked = bookmarks.some((b) => b._id === id);

              return (
                <motion.div
                  key={id}
                  className="bg-white border rounded-xl shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{opp.title}</h2>
                    <p className="text-gray-600">{opp.company}</p>
                    <div className="mt-2 text-sm text-gray-500 space-x-2">
                      <span>{opp.location}</span>
                      <span>• {opp.duration}</span>
                      <span>• {opp.course}</span>
                    </div>
                    <p className="text-red-600 text-sm mt-2 font-medium">
                      Deadline: {opp.deadline ? new Date(opp.deadline).toLocaleDateString() : "N/A"}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setSelected(opp)}
                      className="px-3 py-2 text-sm bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      View Details
                    </button>

                    <motion.button
                      onClick={() => handleBookmark(id)}
                      whileTap={{ scale: 0.9 }}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                        isBookmarked
                          ? "bg-yellow-400 text-gray-900 hover:bg-yellow-500"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {isBookmarked ? "Bookmarked" : "Bookmark"}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Side Drawer Preview */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex justify-end z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full sm:w-[450px] bg-white h-full p-6 overflow-y-auto shadow-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween" }}
            >
              <button
                onClick={() => setSelected(null)}
                className="mb-4 text-gray-500 hover:text-gray-800"
              >
                Close ✕
              </button>
              <h2 className="text-2xl font-bold text-gray-900">{selected.title}</h2>
              <p className="text-gray-600">{selected.company}</p>
              <p className="text-sm text-gray-500 mt-1">{selected.location}</p>
              <p className="text-sm text-gray-500 mt-1">Duration: {selected.duration}</p>
              <p className="text-sm text-gray-500 mt-1">Course: {selected.course}</p>
              <p className="text-red-600 mt-2 font-medium">
                Deadline: {selected.deadline ? new Date(selected.deadline).toLocaleDateString() : "N/A"}
              </p>
              <p className="mt-4 text-gray-700 whitespace-pre-line">{selected.description}</p>
              <div className="mt-6 flex gap-3">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                  Apply Now
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
