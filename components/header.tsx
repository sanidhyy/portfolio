// Import necessary dependencies and components.
"use client"; // This comment indicates that this code should run on the client side in Next.js.

import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { LINKS } from "@/constants";
import { useActiveSectionContext } from "@/context/active-section-context";

// Define the Header component.
const Header = () => {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="z-999 relative">
      {/* Stylish background element for the header */}
      <motion.div
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={shouldReduceMotion ? { duration: 0 } : undefined}
        className="fixed top-0 left-1/2 h-18 w-full rounded-none border border-white/40 bg-white/80 shadow-lg shadow-black/3 backdrop-blur-[0.5rem] sm:top-6 sm:h-13 sm:w-xl sm:rounded-full dark:bg-gray-950/75 dark:border-black/40"
      />

      <nav className="flex fixed top-[0.15rem] left-1/2 h-12 -translate-x-1/2 py-2 sm:top-[1.7rem] sm:h-[initial] sm:py-0">
        <ul className="flex flex-wrap w-88 max-w-[calc(100vw-1rem)] items-center justify-center gap-y-1 text-[0.9rem] font-medium text-gray-500 sm:w-[initial] sm:flex-nowrap sm:gap-5">
          {LINKS.map((link) => (
            <motion.li
              className="h-3/4 flex items-center justify-center relative"
              key={link.hash}
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0 } : undefined}
            >
              <Link
                className={clsx(
                  "flex w-full items-center justify-center px-3 py-3 hover:text-gray-950 transition dark:text-gray-400 dark:hover:text-gray-200",
                  {
                    "text-gray-950! font-medium dark:text-gray-100!":
                      activeSection === link.name,
                  },
                )}
                href={link.hash}
                onClick={() => {
                  // Set the active section and the time of the last click.
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
                aria-current={
                  activeSection === link.name ? "location" : undefined
                }
              >
                {link.name}

                {link.name === activeSection && (
                  // Visual indicator for the active section.
                  <motion.span
                    layoutId="activeSection"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }
                    }
                    className="bg-gray-200/50 rounded-full absolute inset-0 -z-10 dark:bg-gray-800"
                  />
                )}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

// Export the Header component.
export default Header;
