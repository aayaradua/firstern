import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function RemoveInternship() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchInternships() {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get("/api/admin/internships", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.internships)
          ? res.data.internships
          : [];

        setInternships(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load internships.");
      } finally {
        setLoading(false);
      }
    }

    fetchInternships();
  }, []);

  const handleRemove = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");
      await axios.delete(`/api/admin/internships/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });

      setInternships((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to remove internship.");
    }
  };

  if (loading)
    return (
      <p className="text-center text-gray-600 mt-10">Loading internships...</p>
    );

  if (error)
    return (
      <p className="text-center text-red-500 mt-10">{error}</p>
    );

  return (
    <motion.div
      className="min-h-screen bg-gray-50 py-8 px-4 sm:px-8 lg:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {internships.length === 0 && (
          <p className="text-gray-600 col-span-full text-center">
            No internships found.
          </p>
        )}

        {Array.isArray(internships) &&
          internships.map((internship, idx) => (
            <motion.div
              key={internship._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-white border rounded-2xl shadow-md flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {internship.title}
                </h3>
                <p className="text-gray-600 mt-1">{internship.company}</p>
                <p className="text-sm text-gray-500 mt-1">{internship.location}</p>
                {internship.course && (
                  <p className="text-sm text-gray-500 mt-1">Course: {internship.course}</p>
                )}
              </div>
              <motion.button
                onClick={() => handleRemove(internship._id)}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition font-semibold"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Remove
              </motion.button>
            </motion.div>
          ))}
      </motion.div>
    </motion.div>
  );
}
