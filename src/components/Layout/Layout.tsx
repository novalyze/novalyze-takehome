import React from 'react';
import { Outlet } from 'react-router-dom';
import ThemeToggle from '../UI/ThemeToggle';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <header className="p-4 flex justify-between items-center glass-panel sticky top-0 z-50">
        <div className="flex items-center gap-2">
           <div className="h-8 w-8 bg-gradient-to-tr from-primary to-secondary rounded-lg"></div>
           <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
             Novalyze
           </h1>
        </div>
        <ThemeToggle />
      </header>
      
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in relative z-0">
        <Outlet />
      </main>

      <footer className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Novalyze Takehome by Gaurav
      </footer>
    </div>
  );
};

export default Layout;
