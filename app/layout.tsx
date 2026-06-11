"use client";
import './globals.css';
import React, { useState, useEffect } from 'react';
// Changed from ./components/StatusBadge to ./components/StatusBadge
import StatusBadge from './components/StatusBadge'; 

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState('dark');
  const [isHasaOpen, setIsHasaOpen] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <html lang="en" className={theme}>
      <body className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors">
        <header className="sticky top-0 z-50 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="font-bold text-lg">Jelith Nasnin <span className="text-emerald-500"></span></a>
            
            <div className="hidden md:block flex-1 mx-8">
              <input 
                type="text" 
                placeholder="Search projects or ventures..." 
                className="w-full max-w-sm bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-md px-4 py-1.5 text-xs outline-none focus:border-emerald-500 transition-all"
              />
            </div>

            <nav className="hidden md:flex space-x-6 text-sm font-medium text-neutral-500">
              <a href="/" className="hover:text-emerald-500 transition-colors">Home</a>
              <a href="/experience" className="hover:text-emerald-500 transition-colors">Experience</a>
              <a href="/projects" className="hover:text-emerald-500 transition-colors">Projects</a>
              <a href="/ventures" className="hover:text-emerald-500 transition-colors">Ventures</a>
              <a href="/volunteer" className="hover:text-emerald-500 transition-colors">Volunteer</a>
              <a href="/about" className="hover:text-emerald-500 transition-colors">Philosophy</a>
              <a href="/contact" className="hover:text-emerald-500 transition-colors">Contact</a>
            </nav>

            <button 
              onClick={toggleTheme} 
              className="text-xs font-mono ml-4 font-bold px-3 py-1 rounded border border-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
            >
              {theme === 'dark' ? 'LIGHT' : 'DARK'}
            </button>
          </div>
        </header>

        <main>{children}</main>

        <div className="fixed bottom-6 right-6 z-50">
          {isHasaOpen && (
            <div className="w-[300px] p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-2xl mb-4">
              <p className="text-sm font-bold mb-4">System Status</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span>Venture Studio</span>
                  <StatusBadge status="Scaling" />
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span>Advisory</span>
                  <StatusBadge status="Open" />
                </div>
              </div>
            </div>
          )}
          <button 
            onClick={() => setIsHasaOpen(!isHasaOpen)} 
            className="w-14 h-14 bg-emerald-500 rounded-full font-bold text-[10px] text-white shadow-lg hover:scale-110 transition-transform"
          >
            HASA
          </button>
        </div>
      </body>
    </html>
  );
}