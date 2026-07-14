import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

import profile from "../data/profile";

export default class Footer extends Component {
  render() {
    return (
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {profile.name}
            </h2>

            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
              {profile.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li><NavLink to="/" className="hover:text-purple-600 transition">Home</NavLink></li>
              <li><NavLink to="/about" className="hover:text-purple-600 transition">About</NavLink></li>
              <li><NavLink to="/skills" className="hover:text-purple-600 transition">Skills</NavLink></li>
              <li><NavLink to="/projects" className="hover:text-purple-600 transition">Projects</NavLink></li>
              <li><NavLink to="/experience" className="hover:text-purple-600 transition">Experience</NavLink></li>
              <li><NavLink to="/education" className="hover:text-purple-600 transition">Education</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-purple-600 transition">Contact</NavLink></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Connect
            </h3>

            <div className="flex gap-4">

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 shadow flex items-center justify-center hover:bg-purple-600 hover:text-white transition"
              >
                <FaGithub />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 shadow flex items-center justify-center hover:bg-purple-600 hover:text-white transition"
              >
                <FaLinkedin />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 shadow flex items-center justify-center hover:bg-purple-600 hover:text-white transition"
              >
                <FaEnvelope />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 dark:border-gray-800 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p className="flex items-center justify-center gap-2">
            © {new Date().getFullYear()} {profile.name}. Made with
            <FaHeart className="text-red-500" />
            using React, Vite & Tailwind CSS.
          </p>
        </div>
      </motion.footer>
    );
  }
}