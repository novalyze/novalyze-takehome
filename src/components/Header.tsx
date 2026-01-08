"use client";

import { Link } from "react-router-dom";
import { PopoverGroup } from "@headlessui/react";
import Logo from "../img/logo.png";

export default function Header() {
  return (
    <header className="bg-black relative z-50">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <img alt="Novalyze logo" src={Logo} className="h-15 w-auto" />
          </Link>
        </div>
        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <Link to="/" className="text-sm/6 font-semibold text-secondary">
            Home
          </Link>
          <Link to="#" className="text-sm/6 font-semibold text-secondary">
            Marketplace
          </Link>
          <Link to="#" className="text-sm/6 font-semibold text-secondary">
            Company
          </Link>
        </PopoverGroup>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link to="/login" className="text-sm/6 font-semibold text-secondary">
            Log in <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
