import { motion } from "framer-motion";
import { useState } from "react";
import { register } from "../api/auth";
import Logo from "../assets/firstern-logo.png";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    educationLevel: "",
    techTrack: "",
    country: "",
    graduationYear: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const data = await register(form); 
      console.log("Registration success:", data);

      setSuccess("Account created successfully! You can now log in.");
      setForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        educationLevel: "",
        techTrack: "",
        country: "",
        graduationYear: "",
      });

      navigate("/check-email");
    } catch (err) {
      console.error("Registration failed:", err);
      setError(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-md p-8"
      >
        {/* Logo / Brand */}
        <div className="text-center mb-6">
          <img src={Logo} alt="Logo" className="mx-auto w-14 h-14 mb-3" />
          <h2 className="text-2xl font-bold text-gray-900">Create an account ✨</h2>
          <p className="text-gray-600 text-sm">Join us and get started</p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Full name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Full name</label>
            <input
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Education Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Education Level</label>
            <select
              name="educationLevel"
              value={form.educationLevel}
              onChange={handleChange}
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg bg-white text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select education level</option>
              <option value="undergraduate">Undergraduate</option>
              <option value="graduate">Graduate</option>
              <option value="bootcamp">Bootcamp</option>
              <option value="self-taught">Self-Taught</option>
            </select>
          </div>

          {/* Tech Track */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Tech Track</label>
            <select
              name="techTrack"
              value={form.techTrack}
              onChange={handleChange}
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg bg-white text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a track</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="fullstack">Fullstack</option>
              <option value="data-science">Data Science</option>
              <option value="ai-ml">AI / ML</option>
              <option value="cybersecurity">Cybersecurity</option>
              <option value="ui-ux">UI/UX Design</option>
            </select>
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Country</label>
            <select
              name="country"
              value={form.country}
              onChange={handleChange}
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg bg-white text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select your country</option>
              <option value="nigeria">Nigeria</option>
              <option value="ghana">Ghana</option>
              <option value="kenya">Kenya</option>
              <option value="south-africa">South Africa</option>
              <option value="remote">Remote</option>
            </select>
          </div>

          {/* Graduation Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Graduation Year</label>
            <select
              name="graduationYear"
              value={form.graduationYear}
              onChange={handleChange}
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg bg-white text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select year</option>
              {Array.from({ length: 10 }, (_, i) => {
                const year = new Date().getFullYear() + i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Error / Success */}
          {error && <p className="text-red-600 text-sm text-center">{error}</p>}
          {success && <p className="text-green-600 text-sm text-center">{success}</p>}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition flex items-center justify-center"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        {/* Login link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
