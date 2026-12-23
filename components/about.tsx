'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { useSectionInView } from '@/lib/hooks';

import SectionHeading from './section-heading';

const About = () => {
  const { ref } = useSectionInView('About');
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      ref={ref}
      id='about'
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.175 }}
      className='mb-28 max-w-180 scroll-mt-28 text-center leading-8 sm:mb-40'
    >
      <SectionHeading>About me</SectionHeading>

      <p className='mb-3'>
        I&apos;m a self-taught <b className='font-medium'>full-stack developer</b>{' '}
        <u className='underline'>passionate</u> about building modern, scalable web applications. I
        enjoy working across the entire development lifecycle, from designing intuitive user
        interfaces to building reliable backend systems.{' '}
        <i className='italic'>My favorite part of programming</i> is solving complex problems and
        finding practical solutions. My core stack includes{' '}
        <b className='font-medium'>React, Next.js, TypeScript, Node.js, and PostgreSQL</b>. I&apos;m
        always exploring new technologies and looking for ways to improve my craft.
      </p>

      <p>
        <i className='italic'>When I&apos;m not coding</i>, I enjoy playing video games, watching
        movies, and <b className='font-medium'>tinkering</b> with hardware and software. I&apos;m
        also <u className='underline'>passionate</u> about{' '}
        <b className='font-medium'>Linux, self-hosting, and open-source software</b>, and enjoy
        experimenting with new technologies.
      </p>
    </motion.section>
  );
};

export default About;
