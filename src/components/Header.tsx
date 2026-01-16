import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../img/logo.png'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-black dark:bg-gray-900">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-4 sm:p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <img
              alt="Novalyze logo"
              src={Logo}
              className="h-10 sm:h-15 w-auto"
            />
          </a>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          <a href="/" className="text-sm/6 font-semibold text-secondary hover:text-secondary/80">
            Home
          </a>
          <a href="#" className="text-sm/6 font-semibold text-secondary hover:text-secondary/80">
            Marketplace
          </a>
          <a href="#" className="text-sm/6 font-semibold text-secondary hover:text-secondary/80">
            Company
          </a>
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-4">
          <ThemeToggle />
          <a href="/login" className="text-sm/6 font-semibold text-secondary hover:text-secondary/80">
            Log in <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-secondary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="lg:hidden bg-gray-900 border-t border-gray-800">
          <div className="space-y-1 px-4 pb-3 pt-2">
            <a
              href="/"
              className="block rounded-md px-3 py-2 text-base font-semibold text-secondary hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#"
              className="block rounded-md px-3 py-2 text-base font-semibold text-secondary hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Marketplace
            </a>
            <a
              href="#"
              className="block rounded-md px-3 py-2 text-base font-semibold text-secondary hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Company
            </a>
            <a
              href="/login"
              className="block rounded-md px-3 py-2 text-base font-semibold text-secondary hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Log in →
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
