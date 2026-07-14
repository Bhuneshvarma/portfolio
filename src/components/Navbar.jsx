import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

export default class Navbar extends Component {
  state = {
    menuOpen: false,
  };

  toggleMenu = () => {
    this.setState({
      menuOpen: !this.state.menuOpen,
    });
  };

  closeMenu = () => {
    this.setState({
      menuOpen: false,
    });
  };

  render() {
    const links = [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Skills", path: "/skills" },
      { name: "Projects", path: "/projects" },
      { name: "Experience", path: "/experience" },
      { name: "Education", path: "/education" },
      { name: "Contact", path: "/contact" },
    ];

    return (
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-purple-600"
          >
            Bhunesh.
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `transition font-medium ${
                      isActive
                        ? "text-purple-600"
                        : "text-gray-700 dark:text-gray-300 hover:text-purple-600"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            <ThemeToggle />

            <button
              onClick={this.toggleMenu}
              className="lg:hidden text-2xl"
            >
              {this.state.menuOpen ? <FaTimes /> : <FaBars />}
            </button>

          </div>

        </div>

        {/* Mobile Menu */}
        {this.state.menuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-900 shadow-lg">
            <ul className="flex flex-col p-5 gap-4">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={this.closeMenu}
                    className={({ isActive }) =>
                      `block py-2 ${
                        isActive
                          ? "text-purple-600 font-semibold"
                          : "text-gray-700 dark:text-gray-300"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    );
  }
}