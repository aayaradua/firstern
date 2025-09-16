import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50">
      
      {/* Hero Section */}
      <section className="px-6 sm:px-10 py-20 text-center bg-white border-b">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Get in Touch with Firstern
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            Have questions, feedback, or partnership ideas?  
            We’d love to hear from you — reach out anytime.
          </p>
        </motion.div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 px-6 sm:px-10 bg-gray-50 flex-1">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-600">
              Whether you’re a student seeking internships, an institution 
              looking to collaborate, or a partner with opportunities — 
              our team is ready to connect with you.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FiMail className="text-blue-600 text-2xl" />
                <div>
                  <p className="font-medium text-gray-800">Email</p>
                  <a
                    href="mailto:info@firstern.com"
                    className="text-gray-600 hover:text-blue-600 transition"
                  >
                    info@firstern.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiPhone className="text-blue-600 text-2xl" />
                <div>
                  <p className="font-medium text-gray-800">Phone</p>
                  <p className="text-gray-600">+234 (0) 000 0000 000</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiMapPin className="text-blue-600 text-2xl" />
                <div>
                  <p className="font-medium text-gray-800">Office</p>
                  <p className="text-gray-600">Katsina, Nigeria (Expanding Globally)</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-white rounded-xl shadow-sm border"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-3 px-6 font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Let’s Build the Future of Internships Together</h2>
        <p className="mb-6 text-lg">
          We’re always open to collaboration and new ideas.
        </p>
        <a
          href="mailto:info@firstern.com"
          className="px-10 py-4 text-lg font-semibold bg-white text-blue-600 rounded-2xl hover:bg-gray-100 transition"
        >
          Email Us Directly
        </a>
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
