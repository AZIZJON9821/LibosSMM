'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'Katalog', href: '#collections' },
  { label: 'Yangi Kelganlar', href: '#featured' },
  { label: 'Biz haqimizda', href: '#about' },
  { label: 'Bog\'lanish', href: '#footer' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl font-black tracking-tighter text-sapphire lg:text-3xl">
              LIBOS<span className="text-gold">SSM</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <Link 
                key={link.label} 
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-sapphire/70 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <a href="tel:+998712000000" className="hidden items-center gap-2 text-sm font-bold text-sapphire lg:flex">
              <Phone size={16} className="text-gold" />
              <span>+998 71 200 00 00</span>
            </a>
            
            <button className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-sapphire text-white transition-all hover:bg-gold">
              <ShoppingBag size={18} />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-sapphire">0</span>
            </button>

            <button 
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden text-sapphire"
            >
              {mobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-x-0 top-[72px] z-[90] bg-white transition-all duration-300 lg:hidden ${
        mobileMenu ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}>
        <div className="flex flex-col gap-6 p-10 shadow-xl">
          {navLinks.map((link) => (
            <Link 
              key={link.label} 
              href={link.href}
              onClick={() => setMobileMenu(false)}
              className="font-serif text-3xl font-black text-sapphire"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-6 border-t border-sapphire/5 pt-6">
             <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">Telefon</p>
             <p className="text-lg font-bold text-sapphire">+998 71 200 00 00</p>
          </div>
        </div>
      </div>
    </header>
  );
}
