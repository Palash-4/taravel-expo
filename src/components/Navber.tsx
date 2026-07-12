"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPinned } from "lucide-react";
import { useState } from "react";

type NavLink = {
  name: string;
  href: string;
};

const navLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const Navbar = (): React.JSX.Element => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-lg shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md">
            <MapPinned size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900 lg:text-2xl">
              Travel Explorer
            </h1>
            <p className="text-xs text-gray-500">
              Discover Amazing Destinations
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group relative text-[16px] font-medium transition-all duration-300 ${
                  isActive
                    ? "text-teal-600"
                    : "text-gray-700 hover:text-teal-600"
                }`}
              >
                {item.name}

                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-teal-600 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="rounded-lg border border-teal-600 px-5 py-2.5 text-sm font-semibold text-teal-600 transition-all duration-300 hover:bg-teal-50"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-teal-700"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 lg:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t bg-white lg:hidden">
          <div className="space-y-2 px-5 py-5">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-4 py-3 font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-teal-600 text-white"
                      : "text-gray-700 hover:bg-teal-50 hover:text-teal-600"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/login"
                className="rounded-lg border border-teal-600 py-3 text-center font-semibold text-teal-600 transition-all hover:bg-teal-50"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-teal-600 py-3 text-center font-semibold text-white transition-all hover:bg-teal-700"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;