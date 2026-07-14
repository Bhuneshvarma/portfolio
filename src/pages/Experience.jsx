import React from "react";
import experience from "../data/experience";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCode,
} from "react-icons/fa";

function Experience() {
  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Experience
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-center text-gray-600 dark:text-gray-400">
            My professional journey, internships, and hands-on experience in
            developing modern web applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-4 border-purple-500 ml-5">
          {experience.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mb-12 pl-10"
            >

              {/* Timeline Icon */}
              <div className="absolute -left-[26px] top-4">

                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center shadow-xl">

                  <FaBriefcase className="text-white" />

                </div>

              </div>

              {/* Card */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">

                {/* Role */}
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {item.role}
                </h2>

                <div className="flex items-center gap-3 mt-2">
                  {/* Company */}
                  <h3 className="text-lg font-semibold text-purple-600 mt-1">
                    {item.company}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                    {item.type}
                  </span>
                </div>
                {/* Location & Duration */}
                <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-500 dark:text-gray-400">

                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt />
                    <span>{item.location}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <FaCalendarAlt />
                    <span>{item.duration}</span>
                  </div>

                </div>

                {/* Description */}
                <p className="mt-5 text-gray-700 dark:text-gray-300 leading-7">
                  {item.description}
                </p>

                {/* Responsibilities */}
                <div className="mt-6">
                  <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                    Responsibilities
                  </h4>

                  <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                    {item.responsibilities.map((task, index) => (
                      <li key={index}>{task}</li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                    <FaCode />
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;