import React, { Component } from "react";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";
import Button from "./Button";

export default class ProjectCard extends Component {
  render() {
    const { project } = this.props;

    const {
      title,
      description,
      image,
      tech,
      github,
      live,
      category,
      status,
      year,
      featured,
    } = project;

    return (
      <motion.div
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        className="
        bg-white 
        dark:bg-gray-900
        rounded-2xl
        overflow-hidden
        shadow-lg
        border
        border-gray-200
        dark:border-gray-700
        flex
        flex-col
        "
      >

        {/* Image */}

        <div className="relative overflow-hidden">

          <img
            src={image}
            alt={title}
            className="
            w-full
            h-64
            object-cover
            transition
            duration-500
            hover:scale-110
            "
          />


          {featured && (
            <span
              className="
              absolute
              top-4
              left-4
              bg-purple-600
              text-white
              px-3
              py-1
              rounded-full
              text-sm
              "
            >
              Featured
            </span>
          )}

        </div>


        <div className="p-6 flex flex-col flex-1">


          {/* Category + Status */}

          <div className="flex justify-between mb-4">

            <span className="
            bg-blue-100
            text-blue-700
            px-3
            py-1
            rounded-full
            text-sm
            ">
              {category}
            </span>


            <span
              className={`px-3 py-1 rounded-full text-sm ${
                status === "Completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {status}
            </span>

          </div>


          {/* Title */}

          <h2 className="
          text-2xl
          font-bold
          text-gray-900
          dark:text-white
          ">
            {title}
          </h2>


          {/* Year */}

          <div className="
          flex
          items-center
          gap-2
          mt-2
          text-gray-500
          ">
            <FaCalendarAlt />
            {year}
          </div>


          {/* Description */}

          <p className="
          mt-4
          text-gray-600
          dark:text-gray-300
          leading-7
          ">
            {description}
          </p>


          {/* Technology */}

          <div className="flex flex-wrap gap-2 mt-5">

            {tech.map((item,index)=>(
              <span
                key={index}
                className="
                px-3
                py-1
                rounded-full
                bg-purple-100
                text-purple-700
                text-sm
                "
              >
                {item}
              </span>
            ))}

          </div>


          {/* Buttons */}

          <div className="flex gap-3 mt-auto pt-6">


            {github && (
              <Button href={github}>
                <span className="flex items-center gap-2">
                  <FaGithub/>
                  GitHub
                </span>
              </Button>
            )}


            {live && (
              <Button href={live}>
                <span className="flex items-center gap-2">
                  <FaExternalLinkAlt/>
                  Demo
                </span>
              </Button>
            )}

          </div>


        </div>


      </motion.div>
    );
  }
}