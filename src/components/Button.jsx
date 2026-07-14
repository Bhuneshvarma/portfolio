import React, { Component } from "react";

export default class Button extends Component {
  render() {
    const {
      children,
      href,
      type = "button",
      variant = "primary",
      size = "md",
      disabled = false,
      fullWidth = false,
      icon,
    } = this.props;

    const variants = {
      primary:
        "bg-purple-600 text-white hover:bg-purple-700",

      secondary:
        "border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white",

      danger:
        "bg-red-600 text-white hover:bg-red-700",
    };

    const sizes = {
      sm: "px-3 py-2 text-sm",
      md: "px-5 py-2.5",
      lg: "px-7 py-3 text-lg",
    };

    const classes = `
      inline-flex
      items-center
      justify-center
      gap-2
      rounded-lg
      font-medium
      transition
      duration-300
      ${variants[variant]}
      ${sizes[size]}
      ${fullWidth ? "w-full" : ""}
      ${disabled ? "opacity-50 cursor-not-allowed" : ""}
    `;

    if (href) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {icon}
          {children}
        </a>
      );
    }

    return (
      <button
        type={type}
        disabled={disabled}
        className={classes}
      >
        {icon}
        {children}
      </button>
    );
  }
}