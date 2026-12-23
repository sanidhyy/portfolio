// Import the necessary dependencies.
"use client"; // This comment indicates that this code should run on the client side in Next.js.

import { motion, useReducedMotion } from "framer-motion";

// Define the SectionDivider component to display a vertical divider between sections.
const SectionDivider = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="bg-gray-300 my-24 h-16 w-1 rounded-full hidden sm:block dark:bg-gray-300/20"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.125 }}
      aria-hidden
    />
  );
};

export default SectionDivider;
