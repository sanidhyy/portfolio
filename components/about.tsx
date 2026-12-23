// client-side component
"use client";

// Import necessary dependencies and components.
import { motion, useReducedMotion } from "framer-motion";

import { useSectionInView } from "@/lib/hooks";

import SectionHeading from "./section-heading";

// Define the About component.
const About = () => {
  // Use the useSectionInView custom hook to track when the "About" section is in view.
  const { ref } = useSectionInView("About");
  const shouldReduceMotion = useReducedMotion();

  // Return the About section, which uses framer-motion for animations.
  return (
    <motion.section
      ref={ref}
      id="about"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.175 }}
      className="mb-28 max-w-180 text-center leading-8 sm:mb-40 scroll-mt-28"
    >
      {/* Display the section heading for "About me." */}
      <SectionHeading>About me</SectionHeading>

      {/* Display a paragraph with information about the user's background and interests. */}
      <p className="mb-3">
        I&apos;m a self-taught{" "}
        <b className="font-medium">full-stack developer</b>{" "}
        <u className="underline">passionate</u> about building modern, scalable
        web applications. I enjoy working across the entire development
        lifecycle, from designing intuitive user interfaces to building reliable
        backend systems.{" "}
        <i className="italic">My favorite part of programming</i> is solving
        complex problems and finding practical solutions. My core stack includes{" "}
        <b className="font-medium">
          React, Next.js, TypeScript, Node.js, and PostgreSQL
        </b>
        . I&apos;m always exploring new technologies and looking for ways to
        improve my craft.
      </p>

      <p>
        <i className="italic">When I&apos;m not coding</i>, I enjoy playing
        video games, watching movies, and{" "}
        <b className="font-medium">tinkering</b> with hardware and software.
        I&apos;m also <u className="underline">passionate</u> about{" "}
        <b className="font-medium">
          Linux, self-hosting, and open-source software
        </b>
        , and enjoy experimenting with new technologies.
      </p>
    </motion.section>
  );
};

// Export the About component.
export default About;
