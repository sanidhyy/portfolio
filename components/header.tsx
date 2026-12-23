'use client';

import Link from 'next/link';

import clsx from 'clsx';
import { motion, useReducedMotion } from 'framer-motion';

import { LINKS } from '@/constants';
import { useActiveSectionContext } from '@/context/active-section-context';

const Header = () => {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className='relative z-999'>
      <motion.div
        initial={{ y: -100, x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={shouldReduceMotion ? { duration: 0 } : undefined}
        className='fixed top-0 left-1/2 h-18 w-full rounded-none border border-white/40 bg-white/80 shadow-lg shadow-black/3 backdrop-blur-[0.5rem] sm:top-6 sm:h-13 sm:w-xl sm:rounded-full dark:border-black/40 dark:bg-gray-950/75'
      />

      <nav className='fixed top-[0.15rem] left-1/2 flex h-12 -translate-x-1/2 py-2 sm:top-[1.7rem] sm:h-[initial] sm:py-0'>
        <ul className='flex w-88 max-w-[calc(100vw-1rem)] flex-wrap items-center justify-center gap-y-1 text-[0.9rem] font-medium text-gray-500 sm:w-[initial] sm:flex-nowrap sm:gap-5'>
          {LINKS.map((link) => (
            <motion.li
              className='relative flex h-3/4 items-center justify-center'
              key={link.hash}
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0 } : undefined}
            >
              <Link
                className={clsx(
                  'flex w-full items-center justify-center p-3 transition hover:text-gray-950 dark:text-gray-400 dark:hover:text-gray-200',
                  {
                    'font-medium text-gray-950! dark:text-gray-100!': activeSection === link.name,
                  }
                )}
                href={link.hash}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
                aria-current={activeSection === link.name ? 'location' : undefined}
              >
                {link.name}

                {link.name === activeSection && (
                  <motion.span
                    layoutId='activeSection'
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                          }
                    }
                    className='absolute inset-0 -z-10 rounded-full bg-gray-200/50 dark:bg-gray-800'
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

export default Header;
