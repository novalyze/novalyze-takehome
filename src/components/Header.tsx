import { Fragment, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dialog, Disclosure, Popover, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Logo from "../img/logo.png";
import { useTheme } from "../context/ThemeContext";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 shadow-md ${
        isDark ? "bg-[#0f1524] text-white" : "bg-white text-gray-900"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Novalyze</span>
            <img
              className="h-8 w-auto"
              src={Logo || "/placeholder.svg"}
              alt="Novalyze Logo"
            />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 ${
              isDark ? "text-gray-300" : "text-gray-700"
            } cursor-pointer transition-transform active:scale-90`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <Popover.Group className="hidden lg:flex lg:gap-x-12">
          <Link
            to="/"
            className={classNames(
              "text-sm font-semibold leading-6 cursor-pointer",
              location.pathname === "/"
                ? "text-purple-600"
                : isDark
                ? "text-gray-100 hover:text-purple-400"
                : "text-gray-700 hover:text-purple-600"
            )}
          >
            Home
          </Link>
          <Link
            to="#"
            className={`text-sm font-semibold leading-6 cursor-pointer ${
              isDark
                ? "text-gray-100 hover:text-purple-400"
                : "text-gray-700 hover:text-purple-600"
            }`}
          >
            Marketplace
          </Link>
          <Link
            to="#"
            className={`text-sm font-semibold leading-6 cursor-pointer ${
              isDark
                ? "text-gray-100 hover:text-purple-400"
                : "text-gray-700 hover:text-purple-600"
            }`}
          >
            Company
          </Link>

          <Popover className="relative">
            <Popover.Button
              className={`flex items-center gap-x-1 text-sm font-semibold leading-6 cursor-pointer ${
                isDark
                  ? "text-gray-100 hover:text-purple-400"
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Resources
              <ChevronDownIcon
                className={`h-5 w-5 flex-none ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
                aria-hidden="true"
              />
            </Popover.Button>

            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel
                className={`absolute -left-8 top-full z-10 mt-3 w-56 rounded-xl p-2 shadow-lg ring-1 ring-gray-900/5 ${
                  isDark ? "bg-[#1a2235]" : "bg-white"
                }`}
              >
                <div className="py-2">
                  <Link
                    to="#"
                    className={`block rounded-lg px-3 py-2 text-sm font-medium leading-6 cursor-pointer ${
                      isDark
                        ? "text-gray-100 hover:bg-[#252e40]"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    Documentation
                  </Link>
                  <Link
                    to="#"
                    className={`block rounded-lg px-3 py-2 text-sm font-medium leading-6 cursor-pointer ${
                      isDark
                        ? "text-gray-100 hover:bg-[#252e40]"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    API Reference
                  </Link>
                  <Link
                    to="#"
                    className={`block rounded-lg px-3 py-2 text-sm font-medium leading-6 cursor-pointer ${
                      isDark
                        ? "text-gray-100 hover:bg-[#252e40]"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    Tutorials
                  </Link>
                </div>
              </Popover.Panel>
            </Transition>
          </Popover>
        </Popover.Group>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
          <button
            onClick={toggleTheme}
            className={`rounded-full p-1 cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-300 hover:bg-[#252e40]"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {isDark ? (
              <SunIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <MoonIcon className="h-6 w-6" aria-hidden="true" />
            )}
            <span className="sr-only">Toggle theme</span>
          </button>

          <Link
            to="/login"
            className={classNames(
              "flex items-center text-sm font-semibold leading-6 cursor-pointer",
              location.pathname === "/login"
                ? "text-purple-600"
                : isDark
                ? "text-gray-100 hover:text-purple-400"
                : "text-gray-700 hover:text-purple-600"
            )}
          >
            <UserCircleIcon className="h-5 w-5 mr-1" />
            Log in <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </nav>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-50" />
        <Dialog.Panel
          className={`fixed inset-y-0 right-0 z-50 w-full overflow-y-auto px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 ${
            isDark ? "bg-[#0f1524]" : "bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link to="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Novalyze</span>
              <img
                className="h-8 w-auto"
                src={Logo || "/placeholder.svg"}
                alt="Novalyze Logo"
              />
            </Link>
            <button
              type="button"
              className={`-m-2.5 rounded-md p-2.5 cursor-pointer transition-transform active:scale-90 ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Link
                  to="/"
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 cursor-pointer ${
                    isDark
                      ? "text-gray-100 hover:bg-[#252e40]"
                      : "text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="#"
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 cursor-pointer ${
                    isDark
                      ? "text-gray-100 hover:bg-[#252e40]"
                      : "text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  Marketplace
                </Link>
                <Link
                  to="#"
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 cursor-pointer ${
                    isDark
                      ? "text-gray-100 hover:bg-[#252e40]"
                      : "text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  Company
                </Link>
                <Disclosure as="div" className="-mx-3">
                  {({ open }) => (
                    <>
                      <Disclosure.Button
                        className={`flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 cursor-pointer ${
                          isDark
                            ? "text-gray-100 hover:bg-[#252e40]"
                            : "text-gray-900 hover:bg-gray-100"
                        }`}
                      >
                        Resources
                        <ChevronDownIcon
                          className={classNames(
                            open ? "rotate-180" : "",
                            "h-5 w-5 flex-none"
                          )}
                          aria-hidden="true"
                        />
                      </Disclosure.Button>
                      <Disclosure.Panel className="mt-2 space-y-2">
                        <Disclosure.Button
                          as={Link}
                          to="#"
                          className={`block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 cursor-pointer ${
                            isDark
                              ? "text-gray-100 hover:bg-[#252e40]"
                              : "text-gray-900 hover:bg-gray-100"
                          }`}
                        >
                          Documentation
                        </Disclosure.Button>
                        <Disclosure.Button
                          as={Link}
                          to="#"
                          className={`block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 cursor-pointer ${
                            isDark
                              ? "text-gray-100 hover:bg-[#252e40]"
                              : "text-gray-900 hover:bg-gray-100"
                          }`}
                        >
                          API Reference
                        </Disclosure.Button>
                        <Disclosure.Button
                          as={Link}
                          to="#"
                          className={`block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 cursor-pointer ${
                            isDark
                              ? "text-gray-100 hover:bg-[#252e40]"
                              : "text-gray-900 hover:bg-gray-100"
                          }`}
                        >
                          Tutorials
                        </Disclosure.Button>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>
              <div className="py-6">
                <div className="flex items-center justify-between">
                  <Link
                    to="/login"
                    className={`-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 cursor-pointer ${
                      isDark
                        ? "text-gray-100 hover:bg-[#252e40]"
                        : "text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    Log in
                  </Link>
                  <button
                    onClick={toggleTheme}
                    className={`rounded-full p-1 cursor-pointer transition-transform active:scale-90 ${
                      isDark
                        ? "text-gray-300 hover:bg-[#252e40]"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {isDark ? (
                      <SunIcon className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <MoonIcon className="h-6 w-6" aria-hidden="true" />
                    )}
                    <span className="sr-only">Toggle theme</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}
