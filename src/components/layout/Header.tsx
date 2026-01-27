'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Finance', href: '/finance' },
  { name: 'Currency', href: '/currency' },
  { name: 'Unit', href: '/unit' },
  { name: 'Life', href: '/life' },
  { name: 'Math', href: '/math' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-border-subtle lg:hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          {/* Logo & Brand (Mobile Only) */}
          <div className="flex items-center gap-2 shrink-0 lg:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="size-8 bg-black text-white rounded-lg flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[20px]">calculate</span>
              </div>
              <h1 className="text-lg font-bold tracking-tight text-text-main">EasyCalc</h1>
            </Link>
          </div>

          {/* Desktop Navigation (REMOVED - Handled by Sidebar) */}
          
          {/* Right Section: Search & Actions */}
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            {/* Search Bar - Hidden on Mobile Header for simplicity */}
            
            <button className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-main transition-colors px-2 py-1.5">
              <span>Sign in</span>
            </button>
            <button className="flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-all shadow-sm active:transform active:scale-95">
              <span>Get Started</span>
            </button>
            
            {/* Mobile Menu Button - Show until LG */}
            <button
              className="lg:hidden p-2 text-text-main hover:bg-gray-50 rounded-md"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border-subtle bg-white py-4 px-4 space-y-4 shadow-lg absolute w-full top-16 left-0 z-50">
          <div className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-base font-medium text-text-main hover:bg-gray-50 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
             <input
                className="block w-full px-4 py-2 border border-border-subtle rounded-lg bg-gray-50 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                placeholder="Search..."
                type="text"
              />
              <button className="w-full bg-black text-white py-2 rounded-lg font-medium">Get Started</button>
          </div>
        </div>
      )}
    </header>
  );
}
