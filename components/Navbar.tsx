'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Bosh sahifa', href: '/#bosh-sahifa' },
  { label: 'Mebel', href: '/#mebel' },
  { label: 'Aksessuarlar', href: '/#aksessuarlar' },
  { label: 'Online Magazine', href: '/online-magazine' },
  { label: 'Biz haqimizda', href: '/#biz-haqimizda' }
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5 sm:py-8'
        }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`glass-card soft-ring rounded-2xl px-5 py-2.5 text-lg font-semibold tracking-wide text-beigeLight transition-all duration-300 ${scrolled ? 'bg-greenDeep/80' : ''
            }`}
        >
          <span className="font-display text-goldAccent">Sof</span> Mebel
        </motion.div>

        <nav className={`hidden items-center gap-2 rounded-2xl px-2 py-1.5 text-sm text-beigeLight transition-all duration-500 md:flex ${scrolled ? 'bg-greenDeep/90 shadow-soft backdrop-blur-lg' : 'bg-white/5 backdrop-blur-md'
          }`}>
          {navItems.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
              className="relative px-4 py-2 transition-colors hover:text-goldAccent"
            >
              {item.label}
              <motion.span
                className="absolute inset-0 -z-10 rounded-xl bg-white/10 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="glass-card flex h-11 w-11 items-center justify-center rounded-2xl text-beigeLight md:hidden"
          aria-label="Menyu"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.path
                  key="close"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  exit={{ pathLength: 0 }}
                  d="M6 6l12 12M18 6l-12 12"
                  strokeLinecap="round"
                />
              ) : (
                <motion.path
                  key="menu"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  exit={{ pathLength: 0 }}
                  d="M4 7h16M4 12h16M4 17h16"
                  strokeLinecap="round"
                />
              )}
            </AnimatePresence>
          </svg>
        </motion.button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 w-full max-w-7xl px-5 sm:px-8 lg:px-10 md:hidden"
          >
            <nav className="glass-card soft-ring overflow-hidden rounded-2xl border border-white/10 bg-greenDeep/95 p-2 text-beigeLight">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm transition-colors hover:bg-white/10 hover:text-goldAccent"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

