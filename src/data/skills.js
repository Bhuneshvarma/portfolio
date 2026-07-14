import {
  FaReact,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaCode,
  FaTools,
} from "react-icons/fa";

const skills = [
  {
    id: 1,
    title: "Frontend",
    icon: FaReact,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: 2,
    title: "Backend",
    icon: FaServer,
    skills: [
      "Node.js",
      "Express.js",
      "Laravel",
      "PHP",
    ],
  },
  {
    id: 3,
    title: "Database",
    icon: FaDatabase,
    skills: [
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: 4,
    title: "Mobile",
    icon: FaMobileAlt,
    skills: [
      "Flutter",
      "Dart",
    ],
  },
  {
    id: 5,
    title: "Programming",
    icon: FaCode,
    skills: [
      "JavaScript",
      "Python",
      "Java",
      "C",
    ],
  },
  {
    id: 6,
    title: "Tools",
    icon: FaTools,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vite",
    ],
  },
];

export default skills;