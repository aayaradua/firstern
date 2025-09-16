import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiUsers, FiGlobe, FiStar } from "react-icons/fi";
import Logo from "../assets/firstern-logo.png";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50">
      
      {/* Hero Section */}
      <section className="px-6 sm:px-10 py-20 text-center bg-white border-b">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          <img src={Logo} alt="Firstern Logo" className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Firstern: Your First Step Into Global Internships
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            We connect students everywhere with verified opportunities —
            <br /> starting in Africa, growing worldwide.
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 sm:px-10 bg-gray-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              We started Firstern because students everywhere struggle to find
              real, verified internships. Too many face scams, dead listings, or
              limited access. Our mission is to make career opportunities
              accessible, borderless, and trustworthy — empowering students to
              gain real-world experience without barriers.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-xl bg-white border p-8 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Founder’s Note</h3>
            <p className="text-gray-600">
              Hi, I’m Abubakar Ahmad Yar’adua. I created Firstern to solve a
              challenge I faced personally — finding trustworthy internships. I
              believe every student, no matter where they are, deserves a fair
              chance to start their career right.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Mission & Vision</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-gray-50 rounded-xl border"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Mission</h3>
              <p className="text-gray-600">
                To help students transition from classroom to career — faster.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-gray-50 rounded-xl border"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h3>
              <p className="text-gray-600">
                A world where every student can gain real work experience — no
                matter where they live.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-6 sm:px-10 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <FiStar size={28} />, title: "Verified Internships", desc: "Only real, trustworthy opportunities." },
              { icon: <FiGlobe size={28} />, title: "Borderless Access", desc: "Start local, explore global — internships without borders." },
              { icon: <FiUsers size={28} />, title: "Student-First", desc: "Built for students, with clarity and support." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * idx }}
                className="p-6 rounded-xl bg-white border"
              >
                <div className="text-blue-600 mb-3 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact / Numbers */}
      <section className="py-20 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Our Impact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { number: "500+", label: "Internships Curated" },
              { number: "50+", label: "Students Placed" },
              { number: "5+", label: "Partner Institutions" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * idx }}
              >
                <p className="text-4xl font-extrabold text-blue-600">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Join the Movement</h2>
        <p className="mb-8 text-lg">
          Start your journey today — discover verified internships and unlock
          your career potential.
        </p>
        <Link
          to="/Opportunities-page"
          className="px-10 py-4 text-lg font-semibold bg-white text-blue-600 rounded-2xl hover:bg-gray-100 transition"
        >
          Explore Opportunities
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-white border-t border-gray-100 text-gray-500 text-sm">
        <p>
          © {new Date().getFullYear()} Firstern. All rights reserved. | 
          Contact:{" "}
          <a
            href="mailto:info@firstern.com"
            className="text-blue-600 hover:underline"
          >
            info@firstern.com
          </a>
        </p>
      </footer>
    </div>
  );
}
