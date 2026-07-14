import React from "react";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";

import about from "../data/about";
import profile from "../data/profile";
import Button from "../components/Button";

function AboutMe() {
  return (
    <section className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            {about.title}
          </h1>

          <p className="mt-5 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Get to know more about who I am, my journey, and my passion for
            building modern digital experiences.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={profile.image}
              alt={profile.name}
              className="w-80 lg:w-96 rounded-3xl shadow-2xl border-4 border-purple-500 object-cover"
            />
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {about.description.map((paragraph, index) => (
              <p
                key={index}
                className="mb-6 text-lg leading-8 text-gray-700 dark:text-gray-300"
              >
                {paragraph}
              </p>
            ))}

            {/* Personal Info */}
            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 flex items-center gap-3">
                <FaMapMarkerAlt className="text-purple-600 text-xl" />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    valsad, Gujarat
                  </p>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 flex items-center gap-3">
                <FaGraduationCap className="text-purple-600 text-xl" />
                <div>
                  <h4 className="font-semibold">Education</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    MCA Student
                  </p>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 flex items-center gap-3">
                <FaLaptopCode className="text-purple-600 text-xl" />
                <div>
                  <h4 className="font-semibold">Specialization</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Full Stack Development
                  </p>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 flex items-center gap-3">
                <FaBriefcase className="text-purple-600 text-xl" />
                <div>
                  <h4 className="font-semibold">Availability</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Open to Work
                  </p>
                </div>
              </div>

            </div>

            {/* Button */}
            <div className="mt-8">
              <Button href={profile.resume}>
                Download Resume
              </Button>
            </div>

          </motion.div>

        </div>

        {/* Highlights */}
        <div className="mt-24">

          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            What I Bring
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {about.highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                transition={{ duration: 0.2 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl flex items-center gap-4"
              >
                <FaCheckCircle className="text-purple-600 text-2xl" />

                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {item}
                </span>
              </motion.div>
            ))}

          </div>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 text-center">

          <div>
            <h2 className="text-4xl font-bold text-purple-600">
              10+
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Projects
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-purple-600">
              6+
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Technologies
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-purple-600">
              1+
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Years Learning
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-purple-600">
              ∞
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Passion for Coding
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutMe;