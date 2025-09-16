import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { verifyEmail } from "../api/auth"; // API call function
import Logo from "../assets/firstern-logo.png";
import { motion } from "framer-motion";

export default function VerifyEmail() {
  const { verificationToken } = useParams(); // ✅ get token from route param
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [message, setMessage] = useState("");
  
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      if (!verificationToken) {
        setStatus("error");
        setMessage("Invalid verification link.");
        return;
      }

      try {
        const res = await verifyEmail(verificationToken); 
        setStatus("success");
        setMessage(res.message || "Email verified successfully!");
        navigate('/dashboard')
      } catch (err) {
        console.error(err);
        setStatus("error");
        setMessage(err.response?.data?.message || "Verification failed.");
      }
    };

    verify();
  }, [verificationToken]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 text-center"
      >
        <motion.img
          src={Logo}
          alt="Logo"
          className="mx-auto w-14 h-14 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        />

        {status === "loading" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <p className="text-gray-700 mb-4">Verifying your email...</p>
            <div className="flex justify-center">
              <svg
                className="animate-spin h-8 w-8 text-blue-600"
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
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            </div>
          </motion.div>
        )}

        {status === "success" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <p className="text-green-600 font-medium">{message}</p>
            <Link
              to="/login"
              className="mt-4 inline-block text-blue-600 font-medium hover:underline"
            >
              Go to Login
            </Link>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <p className="text-red-600 font-medium">{message}</p>
            <Link
              to="/resend-verification"
              className="mt-4 inline-block text-blue-600 font-medium hover:underline"
            >
              Resend Verification Email
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
