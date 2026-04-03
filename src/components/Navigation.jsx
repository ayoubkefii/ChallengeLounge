import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { BUSINESS, NAV_LINKS } from '../data/info';
import { useTheme } from '../context/ThemeContext';

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
    </svg>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        style={scrolled ? { background: 'var(--nav-bg)' } : {}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[75px] md:h-[90px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <Logo size={70} />
              <div className="hidden sm:block">
                <div className="font-display text-sm tracking-[0.25em] uppercase text-[var(--cream)]">
                  {BUSINESS.shortName}
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--gold)]">
                  {BUSINESS.subtitle}
                </div>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'text-[var(--gold)]'
                      : 'text-[var(--silver)] hover:text-[var(--cream)]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/reservations" className="btn-gold !py-2 !px-6 !text-[10px]">
                Réserver
              </Link>
              <motion.button
                onClick={toggleTheme}
                className="theme-toggle"
                whileTap={{ scale: 0.9, rotate: 15 }}
                aria-label={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </motion.button>
            </div>

            {/* Mobile: theme toggle + hamburger */}
            <div className="lg:hidden flex items-center gap-3 z-[60]">
              <motion.button
                onClick={toggleTheme}
                className="theme-toggle"
                whileTap={{ scale: 0.9, rotate: 15 }}
                aria-label={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </motion.button>
              <button
                className="w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="block w-6 h-[1.5px] bg-[var(--gold)]"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block w-6 h-[1.5px] bg-[var(--gold)]"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="block w-6 h-[1.5px] bg-[var(--gold)]"
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-40 backdrop-blur-lg flex flex-col items-center justify-center"
            style={{ background: 'var(--nav-bg)' }}
          >
            <div className="flex flex-col items-center gap-6">
              <Logo size={100} />
              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.08 + i * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`font-display text-2xl tracking-[0.15em] uppercase transition-colors ${
                      location.pathname === link.path
                        ? 'text-[var(--gold)]'
                        : 'text-[var(--cream)] hover:text-[var(--gold)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-2" />
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 180, damping: 18 }}
              >
                <Link
                  to="/reservations"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold mt-2"
                >
                  Réserver une Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
