import React from "react";
import { motion } from "framer-motion";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 bg-gray-50 dark:bg-gray-950">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-8xl md:text-9xl font-extrabold text-purple-600">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
          Oops! Page Not Found
        </h2>

        <p className="mt-4 max-w-lg mx-auto text-gray-600 dark:text-gray-400">
          The page you're looking for doesn't exist, has been moved, or the URL
          might be incorrect.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
        >
          <FaHome />
          Back to Home
        </Link>
      </motion.div>
    </section>
  );
}

export default NotFound;