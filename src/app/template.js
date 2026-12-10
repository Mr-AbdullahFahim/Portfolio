"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";

// Re-mounts on every navigation: the new page fades up a few pixels.
let firstLoad = true;

export default function Template({ children }) {
  const skip = firstLoad;
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <motion.div
      initial={skip ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
