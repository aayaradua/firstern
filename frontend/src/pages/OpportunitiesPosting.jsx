import { useState } from "react";
import { motion } from "framer-motion";
import { addOpportunity } from "../api/Admin";

export default function AdminPage() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    duration: "",
    course: "",
    deadline: "",
    description: "",
    url: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await addOpportunity(formData);
      console.log('Opportunityis added:', res.data);

      setSuccess("Opportunity posted successfully!");

      setFormData({
        title: "",
        company: "",
        location: "",
        duration: "",
        course: "",
        deadline: "",
        description: "",
        url: "",
      });
    } catch (err) {
      console.error("Error:", err);
      setError(err.response?.data?.message || " Error adding opportunity");
    } finally {
      setLoading(false);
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
        className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600 mb-6">
          Post a new opportunity and make it visible to users.
        </p>

        {success && (
          <motion.div
            className="mb-4 p-3 rounded-lg bg-green-100 text-green-800"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {success}
          </motion.div>
        )}

        {error && (
          <motion.div
            className="mb-4 p-3 rounded-lg bg-red-100 text-red-800"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Input label="Title" name="title" value={formData.title} onChange={handleChange} required />
          <Input label="Company / Organization" name="company" value={formData.company} onChange={handleChange} required />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Location" name="location" value={formData.location} onChange={handleChange} required />
            <Input label="Duration" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g., 3 months" required />
          </div>

          <Input label="Course / Field" name="course" value={formData.course} onChange={handleChange} placeholder="e.g., Computer Science, Marketing" required />
          <Input label="Deadline" name="deadline" type="date" value={formData.deadline} onChange={handleChange} required />
          <Input label="Application URL" name="url" type="url" value={formData.url} onChange={handleChange} placeholder="https://example.com/apply" required />
          
          <Textarea label="Description (optional)" name="description" value={formData.description} onChange={handleChange} rows={4} />

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {loading ? "Posting..." : "Post Opportunity"}
          </motion.button>
        </motion.form>
      </motion.div>
    </motion.div>
  );
}

function Input({ label, name, value, onChange, type = "text", placeholder, required = false }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </motion.div>
  );
}

// Reusable Textarea Component
function Textarea({ label, name, value, onChange, rows = 3 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </motion.div>
  );
}
