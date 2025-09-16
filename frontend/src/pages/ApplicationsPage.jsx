import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get("/api/users/applications", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setApplications(res.data.applications || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to remove this application?")) return;

    try {
      const token = localStorage.getItem("accessToken");
      await axios.delete(`/api/users/applications/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      setApplications((prev) => prev.filter((app) => app._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete application");
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-50 py-12 px-4 sm:px-8 lg:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Applications</h1>
        <p className="text-gray-600 mb-6">
          View, track, and manage all the opportunities you have applied for.
        </p>

        {error && (
          <motion.div
            className="mb-4 p-3 rounded-lg bg-red-100 text-red-800"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}

        {loading ? (
          <p className="text-gray-600">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="text-gray-600">You have not applied to any opportunities yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
            {applications.map((app, idx) => (
              <motion.div
                key={app._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white shadow-md rounded-xl p-5 flex flex-col justify-between hover:shadow-lg transition"
              >
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{app.title}</h3>
                  <p className="text-gray-600 mt-1">{app.company}</p>
                  <p className="text-gray-500 text-sm mt-1">{app.location}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    Applied on: {new Date(app.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-gray-600 mt-2">{app.status || "Pending"}</p>
                </div>

                <div className="mt-4 flex space-x-3">
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    View
                  </a>
                  <button
                    onClick={() => handleDelete(app._id)}
                    className="flex-1 text-center py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
