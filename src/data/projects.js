import profile from "./profile";
import portfolioImg from "../assets/images/portfolio.png";
import shopImg from "../assets/images/shop.png";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A modern, fully responsive developer portfolio showcasing my skills, projects, education, and experience.",

    image: portfolioImg,

    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "React Router",
      "Framer Motion",
    ],

    github: profile.github + "/portfolio",
    live: "https://portfolio.com",

    featured: true,
    status: "Completed",
    category: "Frontend",
    year: "2026",
  },

  {
    id: 2,
    title: "E-Commerce Website",
    description:
      "A responsive e-commerce web application featuring product listings, shopping cart, authentication, and API integration.",

    image: shopImg,

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "REST API",
    ],

    github: profile.github + "/shop",
    live: "",

    featured: true,
    status: "In Progress",
    category: "Full Stack",
    year: "2026",
  },
];

export default projects;