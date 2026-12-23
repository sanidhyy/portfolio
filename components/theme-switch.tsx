'use client';

import { BsMoon, BsSun } from 'react-icons/bs';

import { useThemeContext } from '@/context/theme-context';

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <button
      type='button'
      className='motion-safe:hover:scale-1.15 fixed right-5 bottom-5 flex size-12 items-center justify-center rounded-full border border-white/40 bg-white/80 shadow-2xl backdrop-blur-[0.5rem] transition-all motion-safe:active:scale-105 motion-reduce:hover:opacity-75 motion-reduce:focus:opacity-75 dark:bg-gray-950/80'
      onClick={toggleTheme}
      aria-label='Toggle Dark/Light mode'
      title='Toggle Dark/Light mode'
    >
      {theme === 'light' ? <BsSun /> : <BsMoon />}{' '}
    </button>
  );
};

export default ThemeSwitch;
