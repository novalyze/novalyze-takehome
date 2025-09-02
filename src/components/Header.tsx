"use client";

import React, { useEffect, useState } from "react";
import { PopoverGroup } from "@headlessui/react";
import Logo from "../img/logo.png";
import { useTheme } from "./ThemeProvider";

export default function Header() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  // close on escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="relative z-40 bg-black dark:bg-neutral-950 text-white shadow">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <div className="flex flex-1 items-center min-w-0">
          <a href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
            <img alt="Novalyze logo" src={Logo} className="h-10 w-auto" />
            <span className="sr-only">Novalyze</span>
          </a>
        </div>

        {/* Desktop nav */}
        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <a href="/" className="text-sm font-semibold text-secondary hover:text-white transition">Home</a>
          <a href="#" className="text-sm font-semibold text-secondary hover:text-white transition">Marketplace</a>
          <a href="#" className="text-sm font-semibold text-secondary hover:text-white transition">Company</a>
        </PopoverGroup>

        {/* Desktop actions */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-4 items-center">
          <button
            onClick={toggle}
            className="text-xs font-semibold text-secondary border border-secondary/40 px-3 py-1 rounded-md hover:bg-secondary/10 transition"
          >
            {theme === "light" ? "Dark" : "Light"} mode
          </button>
          <a href="/login" className="text-sm font-semibold text-secondary underline decoration-transparent hover:decoration-secondary/60 decoration-2 underline-offset-4 transition">
            Log in <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggle}
            className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-secondary/40 text-secondary hover:bg-secondary/10 text-xs font-semibold"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Open menu"
            aria-expanded={open}
            className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 transition"
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-full z-40 origin-top overflow-hidden rounded-b-2xl border-t border-white/10 bg-neutral-900/95 backdrop-blur-sm shadow-xl">
            <div className="px-6 pt-4 pb-6 flex flex-col gap-5">
              <nav className="flex flex-col gap-4" aria-label="Mobile">
                <a href="/" className="text-sm font-semibold text-secondary hover:text-white" onClick={() => setOpen(false)}>Home</a>
                <a href="#" className="text-sm font-semibold text-secondary hover:text-white" onClick={() => setOpen(false)}>Marketplace</a>
                <a href="#" className="text-sm font-semibold text-secondary hover:text-white" onClick={() => setOpen(false)}>Company</a>
                <a href="/login" className="text-sm font-semibold text-secondary hover:text-white" onClick={() => setOpen(false)}>Log in →</a>
              </nav>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] tracking-wider uppercase text-white/50">Theme</span>
                <button
                  onClick={() => { toggle(); }}
                  className="px-3 py-1.5 rounded-md text-xs font-semibold bg-secondary/20 text-secondary hover:bg-secondary/30 transition"
                >
                  {theme === 'light' ? 'Enable Dark' : 'Enable Light'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
