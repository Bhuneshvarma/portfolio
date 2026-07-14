import React from "react";
import profile from "../data/profile";
import Button from "../components/Button";

import { TypeAnimation } from "react-type-animation";

import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
} from "react-icons/fa";

function Home() {
  return (<>
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-purple-50 to-indigo-100 dark:from-gray-950 dark:via-gray-900 dark:to-black px-6">
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-indigo-500/20 rounded-full blur-3xl" />

      </div>
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-purple-600 font-semibold mb-3">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white">
            {profile.name}
          </h1>

          <div className="text-2xl lg:text-3xl font-semibold text-purple-600 mt-5 h-14">

            <TypeAnimation
              sequence={[
                ...profile.titles.flatMap((title) => [title, 2000]),
              ]}
              speed={50}
              repeat={Infinity}
            />

          </div>
          <p className="mt-4 text-xl font-medium text-gray-700 dark:text-gray-300">
            Building beautiful, scalable & modern web applications.
          </p>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 leading-8 max-w-xl">
            {profile.description}
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-8">
            <Button href="/projects">
              🚀 View My Work
            </Button>

            <Button href={profile.resume}>
              📄 Download Resume
            </Button>

          </div>

          {/* Social */}

          <div className="flex gap-5 mt-10">

            <motion.a
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-purple-600 hover:text-white transition"
            >
              <FaGithub />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-purple-600 hover:text-white transition"
            >
              <FaLinkedin />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${profile.email}`}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-purple-600 hover:text-white transition"
            >
              <FaEnvelope />
            </motion.a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            whileHover={{
              scale: 1.06,
              rotate: 2,
            }}
            src={profile.image}
            alt={profile.name}
            className="
            aspect-square
            rounded-full
            object-cover
            border-8
            border-white
            shadow-[0_20px_80px_rgba(124,58,237,0.45)]
            hover:scale-105
            transition
            duration-500
            w-96
            "
          />

        </motion.div>

      </div>

      {/* Scroll */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-3xl text-purple-600"
      >

        <FaArrowDown />

      </motion.div>

    </section>
    <section className="py-16 bg-white dark:bg-gray-900 ">

      {/* <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-4xl font-bold text-purple-600">
            10+
          </h2>

          <p>Projects</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-purple-600">
            MERN
          </h2>

          <p>Stack Developer</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-purple-600">
            Flutter
          </h2>

          <p>Developer</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-purple-600">
            OSS
          </h2>

          <p>Open Source Learner</p>
        </div>

      </div> */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        <motion.div
          whileHover={{
            y: -8,
            scale: 1.05,
          }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-4xl font-bold text-purple-600">
            10+
          </h2>

          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Projects Completed
          </p>
        </motion.div>
        <motion.div
          whileHover={{
            y: -8,
            scale: 1.05,
          }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-4xl font-bold text-purple-600">
            5+
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Happy Clients
          </p>
        </motion.div>
        <motion.div
          whileHover={{
            y: -8,
            scale: 1.05,
          }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-4xl font-bold text-purple-600">
            3+
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Years of Experience
          </p>
        </motion.div>
        <motion.div
          whileHover={{
            y: -8,
            scale: 1.05,
          }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-4xl font-bold text-purple-600">
            20+
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Technologies Used
          </p>
        </motion.div> 

      </div>
    </section>
    <section className="py-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Let's Work Together
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          I'm always open to new opportunities and collaborations. If you have a project in mind or just want to say hi, feel free to reach out!
        </p>
        <Button href="/contact" className="mt-6">
          📩 Contact Me
        </Button>
      </div>
    </section>
  </>
  );
}

export default Home;