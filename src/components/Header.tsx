'use client'

import { PopoverGroup } from '@headlessui/react'
import Logo from '../img/logo.png'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-black sticky top-0 z-50">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
      >
        <div className="flex flex-1">
          <Link to="/" className="flex items-center space-x-2">
            <img src={Logo} alt="Novalyze logo" className="h-10 w-auto" />
          </Link>
        </div>

        <PopoverGroup className="hidden lg:flex gap-x-10 flex-1 justify-center">
          <Link to="/" className="text-sm font-semibold text-secondary">
            Home
          </Link>
          <a href="#" className="text-sm font-semibold text-secondary">
            Marketplace
          </a>
          <a href="#" className="text-sm font-semibold text-secondary">
            Company
          </a>
        </PopoverGroup>

          <Link to="/login" className="text-sm font-semibold text-secondary">
            Log in <span >&rarr;</span>
          </Link>
      </nav>
    </header>
  )
}
