import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext"; 
import { updateProfile } from "../api/auth";

export default function SettingsPage() {
  const { user, reloadUser } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    educationLevel: "",
    techTrack: "",
    country: "",
    graduationYear: "",
    password: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName || "",
        email: user.email || "",
        educationLevel: user.educationLevel || "",
        techTrack: user.techTrack || "",
        country: user.country || "",
        graduationYear: user.graduationYear || "",
        password: "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(form);
      await reloadUser();
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert(err.response?.data?.message || "Update failed. Try again.");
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
        className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
        <p className="text-gray-600 mb-6">
          Update your account details and preferences here.
        </p>

        {/* Settings Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Full Name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />

          {/* Education Level */}
          <Select
            label="Education Level"
            name="educationLevel"
            value={form.educationLevel}
            onChange={handleChange}
            options={[
              "Undergraduate",
              "Graduate",
              "Bootcamp",
              "Self-Taught",
            ]}
          />

          {/* Tech Track */}
          <Select
            label="Tech Track"
            name="techTrack"
            value={form.techTrack}
            onChange={handleChange}
            options={[
              "Frontend",
              "Backend",
              "Fullstack",
              "Data Science",
              "AI / ML",
              "Cybersecurity",
              "UI/UX Design",
            ]}
          />

          {/* Country */}
          <Select
            label="Country"
            name="country"
            value={form.country}
            onChange={handleChange}
            options={[
              "Nigeria",
              "Ghana",
              "Kenya",
              "South Africa",
              "Remote",
            ]}
          />

          {/* Graduation Year */}
          <Select
            label="Graduation Year"
            name="graduationYear"
            value={form.graduationYear}
            onChange={handleChange}
            options={Array.from({ length: 10 }, (_, i) =>
              (new Date().getFullYear() + i).toString()
            )}
          />

          <Input
            label="New Password (optional)"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />

          <motion.button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Save Changes
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}

function Input({ label, name, value, onChange, type = "text" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </motion.div>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-2 border rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      >
        <option value="">Select {label}</option>
        {options.map((opt) => (
          <option key={opt} value={opt.toLowerCase()}>
            {opt}
          </option>
        ))}
      </select>
    </motion.div>
  );
}
