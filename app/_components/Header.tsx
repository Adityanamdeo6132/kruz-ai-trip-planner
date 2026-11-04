'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SignInButton, UserButton, useAuth } from '@clerk/nextjs';
import { Menu, X } from 'lucide-react';

const menuOptions = [
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Contact us', path: '/contact-us' },
  { name: 'Dashboard', path: '/dashboard' },
];

function Header() {
  const { isLoaded, isSignedIn } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-3">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo.svg"
            alt="Kruz.ai Logo"
            width={36}
            height={36}
          />

          <div>
            <h3 className="text-xl md:text-2xl font-bold text-blue-950">
              Kruz.ai
            </h3>

            <p className="hidden sm:block text-xs text-gray-500">
              Your AI Trip Assistant
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {menuOptions.map((menu) => (
            <Link
              href={menu.path}
              key={menu.name}
              className="text-base lg:text-lg text-gray-800 font-medium transition-colors hover:text-blue-700"
            >
              {menu.name}
            </Link>
          ))}
        </nav>

        {/* Authentication and Mobile Menu */}
        <div className="flex items-center gap-4">

          {isLoaded && (
            isSignedIn ? (
              <UserButton />
            ) : (
              <div className="hidden sm:block">
                <SignInButton mode="modal">
                  <button className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800">
                    Get Started
                  </button>
                </SignInButton>
              </div>
            )
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-800 hover:bg-gray-100 transition"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg px-5 py-4">

          <div className="flex flex-col gap-1">

            {menuOptions.map((menu) => (
              <Link
                href={menu.path}
                key={menu.name}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-gray-800 font-medium hover:bg-blue-50 hover:text-blue-700 transition"
              >
                {menu.name}
              </Link>
            ))}

            {!isSignedIn && isLoaded && (
              <div className="sm:hidden px-4 pt-3">
                <SignInButton mode="modal">
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                  >
                    Get Started
                  </button>
                </SignInButton>
              </div>
            )}

          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;