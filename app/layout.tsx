import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Toaster } from 'react-hot-toast';

import { Footer, Header, ThemeSwitch } from '@/components';
import { EXTRA_LINKS, OWNER_NAME } from '@/constants';
import ActiveSectionContextProvider from '@/context/active-section-context';
import ThemeContextProvider from '@/context/theme-context';

import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  themeColor: '#CCD6E0',
};

export const metadata: Metadata = {
  title: `${OWNER_NAME} | Full-Stack Developer`,
  description: `${OWNER_NAME} is a full-stack developer with 5+ years of experience specializing in React, Next.js and modern web applications.`,
  authors: {
    name: OWNER_NAME,
    url: EXTRA_LINKS.github,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL),
  alternates: {
    canonical: '/',
  },
  keywords: [
    'reactjs',
    'nextjs',
    'vercel',
    'react',
    'portfolio',
    'portfolio-next',
    'resend',
    'framer-motion',
    'react-hot-toast',
    'react-icons',
    'react-intersection-observer',
    'react-vertical-timeline',
    'tailwindcss',
    'ui/ux',
    'js',
    'javascript',
    'typescript',
    'html',
    'css',
  ],
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    siteName: OWNER_NAME,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className='motion-safe:scroll-smooth!'>
      <body
        className={`${inter.className} relative bg-gray-50 pt-28 text-gray-950 sm:pt-36 dark:bg-gray-900 dark:text-gray-50/90`}
      >
        {/* bg blur effect */}
        <div className='absolute -top-24 right-44 -z-10 size-125 rounded-full bg-[#fbe2e3] blur-[10rem] sm:w-275 dark:bg-[#946263]' />
        <div className='absolute -top-4 -left-140 -z-10 h-200 w-125 rounded-full bg-[#dbd7fb] blur-[10rem] sm:w-275 md:-left-132 lg:-left-112 xl:-left-60 2xl:-left-20 dark:bg-[#676394]' />

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            {children}
            <Footer />

            <aside>
              <Toaster
                position='top-right'
                toastOptions={{
                  className: 'dark:bg-white/10 dark:text-white/80',
                }}
              />
            </aside>

            <aside>
              <ThemeSwitch />
            </aside>
          </ActiveSectionContextProvider>
        </ThemeContextProvider>

        <Analytics />

        <SpeedInsights />
      </body>
    </html>
  );
}
