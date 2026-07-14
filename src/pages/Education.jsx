import React from "react";
import { motion } from "framer-motion";
import education from "../data/education";
import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUniversity,
} from "react-icons/fa";

function Education() {
  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Education
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            My academic journey that built the foundation of my software
            development, problem-solving, and continuous learning.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l-4 border-purple-500 ml-6">

          {education.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mb-12 pl-12"
            >

              {/* Timeline Icon */}
              <div className="absolute -left-[30px] top-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center shadow-xl">
                  <FaGraduationCap className="text-white text-xl" />
                </div>
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-2xl hover:border-purple-500 transition-all duration-300 p-8"
              >

                {/* Degree + Badge */}
                <div className="flex flex-wrap justify-between items-center gap-3">

                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {item.degree}
                  </h2>

                  {item.level && (
                    <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">
                      {item.level}
                    </span>
                  )}

                </div>

                {/* Institution */}
                {item.institution && (
                  <div className="flex items-center gap-2 mt-3 text-lg font-semibold text-purple-600">
                    <FaUniversity />
                    <span>{item.institution}</span>
                  </div>
                )}

                {/* Location + Duration */}
                <div className="flex flex-wrap gap-6 mt-5 text-gray-500 dark:text-gray-400">

                  {item.location && (
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt />
                      <span>{item.location}</span>
                    </div>
                  )}

                  {item.duration && (
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt />
                      <span>{item.duration}</span>
                    </div>
                  )}

                </div>

                {/* Description */}
                {item.description && (
                  <p className="mt-6 leading-8 text-gray-700 dark:text-gray-300">
                    {item.description}
                  </p>
                )}

              </motion.div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;