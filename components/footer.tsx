import Link from 'next/link';

import { EXTRA_LINKS, OWNER_NAME } from '@/constants';

const Footer = () => {
  return (
    <footer className='mb-10 px-4 text-center text-gray-600 dark:text-gray-400'>
      <small className='mb-2 block text-xs'>
        &copy; {new Date().getFullYear()} <b>{OWNER_NAME.split(' ')[0]}</b> | All rights reserved |{' '}
        <Link
          href={EXTRA_LINKS.source_code}
          className='font-semibold'
          target='_blank'
          rel='noreferrer noopener'
          title='View Source Code on GitHub'
        >
          View Source Code
        </Link>
      </small>
      <p className='text-xs'>
        <b className='font-semibold'>About this website:</b> built with React &amp; Next.js (App
        Router and Route Handlers), TypeScript, Tailwind CSS, Framer Motion, Resend, React Hot
        Toast, React Vertical Timeline &amp; Vercel Hosting.
      </p>
    </footer>
  );
};

export default Footer;
