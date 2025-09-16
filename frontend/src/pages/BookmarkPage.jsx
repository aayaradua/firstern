import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useBookmarks } from "../context/BookmarkContext";
import { fetchBookmarks, removeBookmark } from "../api/Bookmark";

export default function BookmarkPage() {
  const { user } = useAuth();
  const { bookmarks, removeBookmark: removeFromContext } = useBookmarks();
  const [opps, setOpps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setOpps([]);
      setLoading(false);
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const res = await fetchBookmarks();
        // Ensure valid data
        setOpps(Array.isArray(res) ? res.filter(Boolean) : []);
      } catch (err) {
        console.error("Failed to fetch bookmark details", err);
        setOpps([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const handleRemoveBookmark = async (opportunityId) => {
    try {
      await removeBookmark(opportunityId);
      removeFromContext(opportunityId); // update context too

      setOpps((prev) =>
        prev.filter(
          (opp) =>
            (opp?._id || opp?.opportunityId || "") !== opportunityId
        )
      );
    } catch (err) {
      console.error("Failed to remove bookmark", err);
      alert("Failed to remove bookmark. Try again.");
    }
  };

  if (!user) {
    return <div className="p-6 text-center">Please log in to view bookmarks.</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50">
      <main className="max-w-5xl mx-auto flex-1 px-6 py-8">
        <motion.h1
          className="text-3xl font-bold mb-6 text-gray-900"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My Bookmarks
        </motion.h1>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : opps.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No bookmarks yet.</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {opps.map((opp, index) => {
              const id =
                opp?._id || opp?.opportunityId || `${opp?.title || "item"}-${index}`;

              return (
                <motion.div
                  key={id}
                  className="bg-white border rounded-xl shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {opp.title || "Untitled"}
                    </h2>
                    <p className="text-gray-600">{opp.company || "Unknown company"}</p>
                    <div className="mt-2 text-sm text-gray-500 space-x-2">
                      <span>{opp.location || "Location N/A"}</span>
                      <span>• {opp.duration || "Duration N/A"}</span>
                      <span>• {opp.course || "Course N/A"}</span>
                    </div>
                    <p className="text-red-600 text-sm mt-2 font-medium">
                      Deadline:{" "}
                      {opp.deadline
                        ? new Date(opp.deadline).toLocaleDateString()
                        : "N/A"}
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
                      onClick={() => handleRemoveBookmark(id)}
                      whileTap={{ scale: 0.9 }}
                      className="px-3 py-2 rounded-lg text-sm font-medium bg-yellow-400 text-gray-900 hover:bg-yellow-500 transition"
                    >
                      Remove Bookmark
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
              <h2 className="text-2xl font-bold text-gray-900">
                {selected.title || "Untitled"}
              </h2>
              <p className="text-gray-600">
                {selected.company || "Unknown company"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {selected.location || "Location N/A"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Duration: {selected.duration || "N/A"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Course: {selected.course || "N/A"}
              </p>
              <p className="text-red-600 mt-2 font-medium">
                Deadline:{" "}
                {selected.deadline
                  ? new Date(selected.deadline).toLocaleDateString()
                  : "N/A"}
              </p>
              <p className="mt-4 text-gray-700 whitespace-pre-line">
                {selected.description || "No description."}
              </p>
              <div className="mt-6 flex gap-3">
                {selected.url && (
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    Apply Now
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
