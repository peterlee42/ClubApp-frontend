'use client';

import { Button } from '@/components/ui/button';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';

export function DarkModeButton() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      localStorage.theme === 'dark' ||
        (!('theme' in localStorage) &&
          window.matchMedia('(prefers-color-scheme: dark)').matches),
    );
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  return (
    <div className='flex flex-wrap items-center gap-2 md:flex-row'>
      <Button variant='outline' size='icon' onClick={() => toggleDarkMode()}>
        {isDarkMode && <SunIcon className='h-4 w-4' />}
        {!isDarkMode && <MoonIcon className='h-4 w-4' />}
      </Button>
    </div>
  );
}
