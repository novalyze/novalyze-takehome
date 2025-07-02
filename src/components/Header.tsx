'use client'

import { PopoverGroup } from '@headlessui/react';
import Logo from '../img/logo.png';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice';
import { RootState } from '../redux/store';
import { useEffect, useState } from 'react';

export default function Header() {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <header className={`bg-black text-secondary${isDarkMode ? '-dark' : ''}`}>
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <img alt="Novalyze logo" src={Logo} className="h-10 w-auto" />
          </a>
        </div>
        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <a href="/" className="text-sm font-semibold text-secondary">
            Home
          </a>
          <a href="#" className="text-sm font-semibold text-secondary">
            Marketplace
          </a>
          <a href="#" className="text-sm font-semibold text-secondary">
            Company
          </a>
        </PopoverGroup>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-4 items-center">
          <button
            onClick={toggleTheme}
            className="text-sm font-semibold text-secondary border px-3 py-1 rounded-md"
          >
            {isDarkMode ? '🌙 Dark' : '☀️ Light'}
          </button>

          {!user?.username ? (
            <a href="/login" className="text-sm font-semibold text-secondary">
              Log in <span aria-hidden="true">&rarr;</span>
            </a>
          ) : (
            <div className="flex items-center gap-3">
              <p className="text-sm font-semibold text-secondary">
                Welcome, {user.username}!
              </p>
              <button
                className="text-sm font-semibold text-red text-secondary-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
