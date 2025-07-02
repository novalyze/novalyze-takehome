'use client';

import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice';
import { RootState } from '../redux/store';
import { useEffect, useRef, useState } from 'react';
import Logo from '../img/logo.png';

export default function Header() {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleChangePassword = () => {
    navigate('/change-password');
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <header className="bg-[#000] text-[var(--color-secondary)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <Link to="/"  className="-m-1.5 p-1.5">
            <span className="sr-only">Novalyze</span>
            <img src={Logo} alt="Novalyze logo" className="h-10 w-auto" />
          </Link>
        </div>

        <div className="hidden lg:flex lg:gap-x-12">
          <Link to="/" className="text-sm font-semibold text-[var(--color-secondary)]">Home</Link>
          <Link to="#" className="text-sm font-semibold text-[var(--color-secondary)]">Marketplace</Link>
          <Link to="#" className="text-sm font-semibold text-[var(--color-secondary)]">Company</Link>
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-4 items-center relative">
          <button
            onClick={toggleTheme}
            className="text-sm font-semibold border px-3 py-1 rounded-md text-[var(--color-secondary)]"
          >
            {isDarkMode ? '🌙 Dark' : '☀️ Light'}
          </button>

          {!user?.username ? (
            <Link to="/login" className="text-sm font-semibold text-[var(--color-secondary)]">
              Log in <span aria-hidden="true">&rarr;</span>
            </Link>
          ) : (
            <div className="flex items-center gap-3 relative" ref={menuRef}>
              <p className="text-sm font-semibold text-[var(--color-secondary)]">
                Welcome, {user.username}!
              </p>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-[var(--color-secondary)] px-2 py-1 text-xl font-bold"
              >
                &#8942;
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 rounded-md bg-white text-gray-700 shadow-lg z-10">
                  <button
                    onClick={handleChangePassword}
                    className="block w-full text-left px-4 py-2 text-sm rounded-t-md hover:bg-gray-100"
                  >
                    Change Password
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm rounded-b-md text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
