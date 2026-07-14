import React, { useState } from "react";
import contact from "../data/contact";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUser,
} from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message.");
    }
  };

  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Get In Touch
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Have a project, internship opportunity, or collaboration in mind?
            I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8"
          >

            <h2 className="text-2xl font-bold mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">

              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 hover:text-purple-600 transition"
              >
                <FaEnvelope className="text-purple-600 text-xl" />
                <span>{contact.email}</span>
              </a>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-purple-600 text-xl" />
                <span>{contact.location}</span>
              </div>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-purple-600 transition"
              >
                <FaGithub className="text-purple-600 text-xl" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-purple-600 transition"
              >
                <FaLinkedin className="text-purple-600 text-xl" />
                <span>LinkedIn</span>
              </a>

            </div>

            <div className="mt-10 p-5 rounded-xl bg-purple-50 dark:bg-gray-800">
              <h3 className="font-semibold mb-2">
                Availability
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                {contact.availability}
              </p>
            </div>

          </motion.div>

          {/* Right */}
          <motion.form
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 space-y-5"
          >

            <div className="relative">

              <FaUser className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full pl-12 p-3 rounded-lg border focus:ring-2 focus:ring-purple-500 outline-none"
              />

            </div>

            <div className="relative">

              <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full pl-12 p-3 rounded-lg border focus:ring-2 focus:ring-purple-500 outline-none"
              />

            </div>

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message..."
              value={form.message}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-purple-500 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <FaPaperPlane />

              {loading ? "Sending..." : "Send Message"}
            </button>

          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;