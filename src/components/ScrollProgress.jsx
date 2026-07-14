import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="
        fixed
        top-0
        left-0
        right-0
        h-1
        bg-gradient-to-r
        from-purple-500
        via-indigo-500
        to-pink-500
        origin-left
        z-[9999]
      "
    />
  );
}

export default ScrollProgress;