'use client';

import React from 'react';

import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

import { EXPERIENCES_DATA } from '@/constants';
import { useActiveSectionContext } from '@/context/active-section-context';
import { useThemeContext } from '@/context/theme-context';
import { useSectionInView } from '@/lib/hooks';

import SectionHeading from './section-heading';

const Experience = () => {
  const { ref } = useSectionInView('Experience', 0.5);
  const { theme } = useThemeContext();
  const { activeSection } = useActiveSectionContext();

  const isExperienceSectionActive = activeSection === 'Experience';

  return (
    <section ref={ref} id='experience' className='mb-28 scroll-mt-28 sm:mb-40'>
      <SectionHeading>My experience</SectionHeading>

      <VerticalTimeline lineColor=''>
        {EXPERIENCES_DATA.map((experience, i) => (
          <React.Fragment key={`experience-${i}`}>
            <VerticalTimelineElement
              visible={isExperienceSectionActive}
              contentStyle={{
                background: theme === 'light' ? '#f3f4f6' : 'rgba(255, 255, 255, 0.05)',
                boxShadow: 'none',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                textAlign: 'left',
                padding: '1.3rem 2rem',
              }}
              contentArrowStyle={{
                borderRight:
                  theme === 'light'
                    ? '0.4rem solid #9ca3af'
                    : '0.4rem solid rgba(255, 255, 255, 0.5)',
              }}
              date={experience.date}
              icon={experience.icon}
              iconStyle={{
                background: theme === 'light' ? '#fff' : 'rgba(255, 255, 255, 0.15)',
                fontSize: '1.5rem',
              }}
            >
              <h3 className='font-semibold'>{experience.title}</h3>
              <p className='mt-1! text-sm! font-medium! text-gray-600 dark:text-white/60'>
                {experience.role}
              </p>

              <p className='mt-1! font-normal! text-gray-700 dark:text-white/75'>
                {experience.description}
              </p>
            </VerticalTimelineElement>
          </React.Fragment>
        ))}
      </VerticalTimeline>
    </section>
  );
};

export default Experience;
