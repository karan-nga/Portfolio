"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <motion.div
        className="absolute rounded-full bg-accent/5 blur-3xl"
        style={{
          width: 600,
          height: 600,
          left: position.x - 300,
          top: position.y - 300,
        }}
        animate={{ left: position.x - 300, top: position.y - 300 }}
        transition={{ type: "spring", stiffness: 150, damping: 30, mass: 0.5 }}
      />
    </motion.div>
  );
}
