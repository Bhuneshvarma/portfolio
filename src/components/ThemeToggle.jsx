import { FaMoon, FaSun } from "react-icons/fa";
import useTheme from "../hooks/useTheme";

function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="w-11 h-11 rounded-full bg-purple-600 text-white flex items-center justify-center hover:scale-110 transition"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default ThemeToggle;