'use client';

import { createContext, useContext, useEffect, useState } from 'react';

import { MotionConfig } from 'framer-motion';

type Theme = 'light' | 'dark';

type ThemeContextProviderProps = {
  children: React.ReactNode;
};

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const ThemeContextProvider = ({ children }: ThemeContextProviderProps) => {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      window.localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      window.localStorage.setItem('theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    const localTheme = window.localStorage.getItem('theme') as Theme | null;

    const applyTheme = (newTheme: Theme) => {
      setTheme(newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    if (localTheme) {
      queueMicrotask(() => applyTheme(localTheme));
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      queueMicrotask(() => applyTheme('dark'));
    }
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      <MotionConfig reducedMotion='user'>{children}</MotionConfig>
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error('useThemeContext must be used within a ThemeContextProvider');
  }

  return context;
};

export default ThemeContextProvider;
