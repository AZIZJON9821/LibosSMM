'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search, Phone } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'Katalog', href: '#mebel' },
  { label: 'To\'plamlar', href: '#aksessuarlar' },
  { label: 'Biz haqimizda', href: '#biz-haqimizda' },
  { label: 'Kontakt', href: '#footer' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${scrolled ? 'glass-header py-3' : 'bg-transparent py-5'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-greenDeep">
            SOF<span className="text-goldAccent">MEBEL</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest text-greenDeep/70 transition-colors hover:text-goldAccent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <a href="tel:+998712000000" className="hidden items-center gap-2 text-sm font-bold md:flex">
            <Phone size={16} className="text-goldAccent" />
            <span>+998 71 200 00 00</span>
          </a>

          <button className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-greenDeep px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-goldAccent">
            <ShoppingBag size={16} />
            <span className="hidden lg:inline">Savatcha</span>
          </button>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-greenDeep/5 text-greenDeep md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-greenDeep/5 bg-white md:hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-greenDeep hover:text-goldAccent"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-greenDeep/5" />
              <div className="flex items-center gap-3 font-bold">
                <Phone size={20} className="text-goldAccent" />
                <span>+998 71 200 00 00</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

