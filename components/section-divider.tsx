'use client';

import { motion, useReducedMotion } from 'framer-motion';

const SectionDivider = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className='my-24 hidden h-16 w-1 rounded-full bg-gray-300 sm:block dark:bg-gray-300/20'
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.125 }}
      aria-hidden
    />
  );
};

export default SectionDivider;
