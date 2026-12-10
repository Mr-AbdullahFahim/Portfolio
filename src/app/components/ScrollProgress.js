"use client";
import { motion, useScroll, useSpring } from "framer-motion";

// One hairline across the very top. Nothing else.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-saffron/70" style={{ scaleX }} />;
}
