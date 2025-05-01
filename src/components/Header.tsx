'use client'

import {
  PopoverGroup
} from '@headlessui/react'
import Logo from '../img/logo.png'

export default function Header() {

  return (
    <header className="bg-black">
  <nav aria-label="Global" className="mx-auto flex max-w-8xl items-center justify-between p-6 lg:px-8">
    {/* Logo Section */}
    <div className="flex lg:flex-1">
      <a href="#" className="-m-1.5 p-1.5">
        <span className="sr-only">Your Company</span>
        <img alt="Novalyze logo" src={Logo} className="h-10 w-auto" />
      </a>
    </div>

    {/* Main Navigation */}
    <PopoverGroup className="hidden lg:flex lg:gap-x-20">
      <a
        href="/"
        className="relative text-xl font-light text-secondary after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
      >
        Home
      </a>
      <a
        href="#"
        className="relative text-xl font-light text-secondary after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
      >
        Marketplace
      </a>
      <a
        href="#"
        className="relative text-xl font-light text-secondary after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
      >
        Company
      </a>
    </PopoverGroup>

    {/* Login Link */}
    <div className="hidden lg:flex lg:gap-x-10 lg:flex-1 lg:justify-end">
      <a
        href="/login"
        className="relative text-lg border px-5 p-1.5 font-semibold text-secondary after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
      >
        Log in <span aria-hidden="true"></span>
      </a>
      <a
        href="/signUp"
        className="relative text-lg border px-5 p-1.5 font-semibold bg-gray-400 hover:bg-gray-500 transition-colors duration-300 after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
      >
        Sign Up <span aria-hidden="true"></span>
      </a>
    </div>
  </nav>
</header>

  )
}
