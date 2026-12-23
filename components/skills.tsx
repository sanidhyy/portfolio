"use client";

import { motion, useReducedMotion } from "framer-motion";

import { SKILLS_DATA } from "@/constants";
import { useSectionInView } from "@/lib/hooks";

import SectionHeading from "./section-heading";

const Skills = () => {
  // Use the custom hook to determine when this section is in view
  const { ref } = useSectionInView("Skills");
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="skills"
      ref={ref}
      className="mb-28 max-w-212 scroll-mt-28 text-center sm:mb-40 leading-8"
    >
      <SectionHeading>My skills</SectionHeading>

      <ul className="flex flex-wrap justify-center gap-2 text-lg text-gray-800">
        {SKILLS_DATA.map((skill, i) => (
          <motion.li
            key={`skill-${i}`}
            className="bg-white borderBlack max-sm:text-sm rounded-md md:rounded-xl px-3.5 py-1.5 md:px-5 md:py-3 dark:bg-white/10 dark:text-white/80"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { delay: 0.05 * i }
            }
            viewport={{ once: true }}
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
};

export default Skills;
