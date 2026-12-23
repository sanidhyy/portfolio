'use client';

import Image from 'next/image';
import Link from 'next/link';

import { motion, useReducedMotion } from 'framer-motion';
import { BsArrowRight, BsLinkedin } from 'react-icons/bs';
import { FaGithubSquare } from 'react-icons/fa';
import { HiDownload } from 'react-icons/hi';

import { EXTRA_LINKS, OWNER_NAME } from '@/constants';
import { useActiveSectionContext } from '@/context/active-section-context';
import { useSectionInView } from '@/lib/hooks';

const Intro = () => {
  const { ref } = useSectionInView('Home', 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section ref={ref} id='home' className='mb-28 max-w-200 scroll-mt-400 text-center sm:mb-0'>
      <div className='flex items-center justify-center'>
        <div className='relative'>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    type: 'tween',
                    duration: 0.2,
                  }
            }
          >
            <Image
              src='/profile.png'
              alt={`${OWNER_NAME.split(' ')[0]} portrait`}
              width={192}
              height={192}
              quality={95}
              preload
              className='size-24 rounded-full border-[0.35rem] border-white object-cover shadow-xl'
            />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 125,
                    delay: 0.1,
                    duration: 0.7,
                  }
            }
            className='absolute right-0 bottom-0 text-2xl'
          >
            👋
          </motion.span>
        </div>
      </div>

      <motion.h1
        className='mt-4 mb-10 px-4 text-2xl leading-normal! font-medium sm:text-4xl'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : undefined}
      >
        <b className='font-bold'>Hi, I&apos;m {OWNER_NAME.split(' ')[0]}.</b> I&apos;m a{' '}
        <b className='font-bold'>full-stack developer</b> with <b className='font-bold'>5+ years</b>{' '}
        of experience. I enjoy building <i className='italic'>sites and apps</i>. My focus is{' '}
        <u className='underline'>React (Next.js)</u>.
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.1 }}
        className='flex flex-col items-center justify-center gap-y-4 sm:flex-row sm:gap-x-2'
      >
        <div className='flex flex-col gap-2 text-lg font-medium sm:flex-row'>
          <Link
            href='#contact'
            className='group flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-hidden transition hover:bg-gray-950 motion-safe:hover:scale-105 motion-safe:focus:scale-105 motion-safe:active:scale-95'
            onClick={() => {
              setActiveSection('Contact');
              setTimeOfLastClick(Date.now());
            }}
          >
            Contact me
            <BsArrowRight className='opacity-70 transition motion-safe:group-hover:translate-x-0.5' />
          </Link>

          <Link
            href={EXTRA_LINKS.resume}
            target='_blank'
            className='group flex items-center gap-2 rounded-full borderBlack bg-white px-7 py-3 outline-hidden transition motion-safe:hover:scale-105 motion-safe:focus:scale-105 motion-safe:active:scale-95 motion-reduce:hover:opacity-75 motion-reduce:focus:opacity-75 dark:bg-white/10'
          >
            My Resume
            <HiDownload className='opacity-60 transition motion-safe:group-hover:translate-y-0.5' />
          </Link>
        </div>
        <div className='flex gap-2 text-lg font-medium'>
          <Link
            href={EXTRA_LINKS.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 rounded-full borderBlack bg-white p-4 text-gray-700 outline-hidden transition motion-safe:hover:scale-110 motion-safe:focus:scale-110 motion-safe:active:scale-95 motion-reduce:hover:opacity-75 motion-reduce:focus:opacity-75 dark:bg-white/10 dark:text-white/60'
            aria-label='Linkedin'
            title='Linkedin'
          >
            <BsLinkedin />
          </Link>

          <Link
            href={EXTRA_LINKS.github}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 rounded-full borderBlack bg-white p-4 text-[1.35rem] text-gray-700 outline-hidden transition motion-safe:hover:scale-110 motion-safe:focus:scale-110 motion-safe:active:scale-95 motion-reduce:hover:opacity-75 dark:bg-white/10 dark:text-white/60'
            aria-label='GitHub'
            title='GitHub'
          >
            <FaGithubSquare />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default Intro;
