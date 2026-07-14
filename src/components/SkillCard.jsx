import React, { Component } from "react";
import { motion } from "framer-motion";

export default class SkillCard extends Component {
  render() {
    const { title, icon: Icon, skills } = this.props;
    return (
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="
          group
          bg-white
          dark:bg-gray-900
          border
          border-gray-200
          dark:border-gray-700
          rounded-2xl
          p-6
          shadow-lg
          hover:shadow-2xl
          transition-all
          duration-300
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div
            className="
              w-16
              h-16
              rounded-2xl
              flex
              items-center
              justify-center
              text-3xl
              bg-gradient-to-r
              from-purple-500
              to-indigo-600
              text-white
              shadow-lg
              group-hover:rotate-6
              transition
            "
          >
           <Icon />
          </div>

          <span className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
            {skills.length} Skills
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">
          {title}
        </h2>

        {/* Skills */}
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.08 }}
              className="
                px-3
                py-2
                rounded-full
                text-sm
                font-medium
                bg-gray-100
                dark:bg-gray-800
                text-gray-700
                dark:text-gray-300
                border
                border-gray-200
                dark:border-gray-700
              "
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    );
  }
}