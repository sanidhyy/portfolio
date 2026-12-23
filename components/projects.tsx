'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { motion, useScroll, useTransform } from 'framer-motion';

import { PROJECTS_DATA } from '@/constants';
import { useSectionInView } from '@/lib/hooks';

import SectionHeading from './section-heading';

type ProjectProps = (typeof PROJECTS_DATA)[number];

const Project = ({ title, description, tags, imageUrl, projectUrl }: ProjectProps) => {
  const projectRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: projectRef,
    offset: ['0 1', '1.33 1'],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.article
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      ref={projectRef}
      className='group mb-3 last:mb-0 motion-reduce:transform-none! motion-reduce:opacity-100! sm:mb-8'
    >
      <div className='relative max-w-2xl overflow-hidden rounded-lg border border-black/5 bg-gray-100 transition hover:bg-gray-200 sm:h-80 sm:pr-8 sm:group-even:pl-8 dark:bg-white/10 dark:hover:bg-white/20'>
        <div className='flex h-full flex-col px-5 pt-4 pb-7 sm:max-w-[50%] sm:pt-10 sm:pr-2 sm:pl-10 sm:group-even:ml-72'>
          <div className='flex items-center justify-between gap-2'>
            <h3 className='text-2xl font-semibold'>{title}</h3>

            <Link
              href={projectUrl}
              aria-label={`Visit ${title}`}
              target='_blank'
              rel='noopener noreferrer'
              className='text-sm font-medium underline underline-offset-4 sm:hidden'
            >
              Visit &#8599;
            </Link>
          </div>

          <p className='mt-2 leading-relaxed text-gray-700 dark:text-white/70'>{description}</p>

          <ul className='mt-4 flex flex-wrap gap-2 sm:mt-auto'>
            {tags.map((tag, i) => (
              <li
                key={`${title}-tags-${i}`}
                className='rounded-full bg-black/70 px-3 py-1 text-[0.7rem] tracking-wider text-white uppercase dark:text-white/70'
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={projectUrl}
          target='_blank'
          rel='noreferrer noopener'
          aria-label={`Visit ${title}`}
          className='group/project hidden focus:outline-none! sm:block'
        >
          <Image
            src={imageUrl}
            alt={title}
            quality={95}
            className='motion-safe:group-focus/project:scale-1.04 motion-safe:group-hover:scale-1.04 absolute top-8 -right-40 w-113 rounded-t-lg shadow-2xl transition group-even:right-[initial] group-even:-left-40 group-focus-visible/project:outline-2 group-focus-visible/project:-outline-offset-2 group-focus-visible/project:outline-blue-500 motion-safe:group-hover:-translate-x-3 motion-safe:group-hover:translate-y-3 motion-safe:group-hover:-rotate-2 motion-safe:group-hover:group-even:translate-3 motion-safe:group-hover:group-even:rotate-2 motion-safe:group-focus/project:-translate-x-3 motion-safe:group-focus/project:translate-y-3 motion-safe:group-focus/project:-rotate-2 motion-safe:group-focus/project:group-even:translate-3 motion-safe:group-focus/project:group-even:rotate-2'
          />
        </Link>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const { ref } = useSectionInView('Projects', 0.5);

  return (
    <section ref={ref} id='projects' className='mb-28 scroll-mt-28'>
      <SectionHeading>My projects</SectionHeading>
      <div>
        {PROJECTS_DATA.map((project, i) => (
          <Project key={`project-${i}`} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
