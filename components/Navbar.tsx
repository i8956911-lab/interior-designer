'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    { name: 'SERVICES', href: '/services' },
    { name: 'PROJECTS', href: '/projects' },
    { name: 'REVIEWS', href: '/reviews' },
    { name: 'CONTACT', href: '/contact' },
  ];

  // If not on home page, navbar is always solid background
  const navBackgroundClass = (isScrolled || !isHome)
    ? 'bg-ivory/95 backdrop-blur-md shadow-sm py-4'
    : 'bg-transparent py-6';

  const textColorClass = (isScrolled || !isHome)
    ? 'text-charcoal'
    : 'text-white';

  const linkColorClass = (isScrolled || !isHome)
    ? 'text-charcoal hover:text-gold'
    : 'text-white/90 hover:text-gold';

  const btnClass = (isScrolled || !isHome)
    ? 'bg-charcoal text-white hover:bg-gold'
    : 'bg-white text-charcoal hover:bg-gold hover:text-white';

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBackgroundClass}`}>
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-bold tracking-tight z-50 relative flex gap-1">
          <span className={textColorClass}>PRIYA</span>
          <span className={(isScrolled || !isHome) ? 'text-gold' : 'text-gold/90'}>INTERIORS</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors tracking-wider ${
                    pathname === link.href ? 'text-gold' : linkColorClass
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className={`px-6 py-2.5 rounded-none text-sm font-medium transition-all ${btnClass}`}
          >
            Get Free Consultation
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className={`lg:hidden z-50 relative p-2 ${
            isScrolled || !isHome || isMobileMenuOpen ? 'text-charcoal' : 'text-white'
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-ivory flex flex-col items-center justify-center pt-20 pb-10 px-6 lg:hidden"
            >
              <ul className="flex flex-col items-center gap-8 text-center">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-2xl font-serif transition-colors ${
                        pathname === link.href ? 'text-gold' : 'text-charcoal hover:text-gold'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-12 px-8 py-4 bg-charcoal text-white rounded-none text-lg font-medium hover:bg-gold transition-colors w-full text-center max-w-xs"
              >
                Get Free Consultation
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
