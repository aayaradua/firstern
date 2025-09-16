import { motion } from "framer-motion";
import Logo from "../assets/firstern-logo.png"; 
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50">

      {/* Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between px-6 sm:px-8 py-4 sm:py-5 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Firstern Logo" className="h-10 w-10" />
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Firstern
          </span>
        </div>
        <nav className="flex flex-wrap items-center gap-4 mt-2 sm:mt-0 sm:space-x-6">
          <Link to="/about" className="text-gray-600 hover:text-blue-600 transition">About</Link>
          <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition">Contact</Link>
          {user?.role === "admin" && (
            <Link 
              to="/admin" 
              className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300 transition"
            >
              Admin Panel
            </Link>
          )}
        </nav>
        <div className="flex gap-2 mt-2 sm:mt-0">
          {!user ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <span className="text-gray-700 font-medium">Hi, {user.fullName}</span>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-1 items-center justify-center px-6 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl text-center"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Your First Step into Global Internships
          </h1>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            From classroom to career — faster. Firstern connects students to verified, 
            trusted internships worldwide. Starting in Africa, growing everywhere.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/opportunities-page"
              className="px-10 py-4 text-lg font-semibold bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition"
            >
              See Opportunities
            </Link>
            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="px-10 py-4 text-lg font-semibold bg-gray-200 text-gray-800 rounded-2xl hover:bg-gray-300 transition"
              >
                Admin Panel
              </Link>
            )}
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {[
            { title: "Verified Internships", desc: "Only real, trustworthy opportunities — no noise." },
            { title: "Borderless Access", desc: "Start local, explore global — internships without borders." },
            { title: "Career Clarity", desc: "Your first step into experience that matters." }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * idx }}
              className="p-6 rounded-xl bg-white border shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">
            Featured Opportunities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: "Frontend Developer Intern", company: "TechCorp", location: "Remote", deadline: "Sept 20, 2025" },
              { title: "Data Analyst Intern", company: "DataWorks", location: "Lagos, NG", deadline: "Oct 5, 2025" },
              { title: "Marketing Intern", company: "CreativeHub", location: "Remote", deadline: "Oct 15, 2025" }
            ].map((opp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className="p-6 rounded-xl border bg-gray-50 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">{opp.title}</h3>
                <p className="text-gray-700">{opp.company}</p>
                <p className="text-sm sm:text-base text-gray-500">{opp.location}</p>
                <p className="text-sm sm:text-base text-gray-500 mt-2">Deadline: {opp.deadline}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "Browse", desc: "Explore curated and verified internships." },
              { step: "Sign Up", desc: "Create your profile to save and track opportunities." },
              { step: "Apply", desc: "Apply directly and start your journey — no middlemen." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * idx }}
              >
                <h3 className="text-xl sm:text-2xl font-semibold mb-2">{idx + 1}. {item.step}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="py-20 bg-blue-600 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">Start Your Career Journey Today</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/opportunities-page"
            className="px-10 py-4 text-lg sm:text-xl font-semibold bg-white text-blue-600 rounded-2xl hover:bg-gray-100 transition"
          >
            See Opportunities
          </Link>
          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="px-10 py-4 text-lg sm:text-xl font-semibold bg-gray-200 text-gray-800 rounded-2xl hover:bg-gray-300 transition"
            >
              Admin Panel
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-white border-t border-gray-100 text-gray-500 text-sm">
        <div className="mb-3 flex flex-wrap justify-center gap-2">
          <a href="#about" className="hover:text-blue-600">About</a> | 
          <a href="#contact" className="hover:text-blue-600">Contact</a> | 
          <a href="#privacy" className="hover:text-blue-600">Privacy</a> | 
          <a href="#terms" className="hover:text-blue-600">Terms</a>
        </div>
        <p>
          © {new Date().getFullYear()} Firstern. All rights reserved. | 
          Contact: <a href="mailto:info@firstern.com" className="text-blue-600 hover:underline">info@firstern.com</a>
        </p>
      </footer>

    </div>
  );
}
