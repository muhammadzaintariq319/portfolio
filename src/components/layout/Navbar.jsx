import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Command } from 'lucide-react';
import { navLinks } from '@/content/navLinks';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';




export function Navbar({ onOpenCommandPalette }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300 border-b',
          isScrolled ?
            'glass border-[var(--color-border-subtle)] shadow-sm' :
            'bg-[var(--color-bg)] border-transparent'
        )}>

        <nav className="container-main flex items-center justify-between h-20" aria-label="Main navigation">
          <Link
            to="/"
            className="font-display text-xl font-black tracking-tight text-[var(--color-text-primary)] hover:opacity-70 transition-opacity">

            ZT<span className="text-[var(--color-accent)]">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'relative text-sm font-bold uppercase tracking-wider transition-colors py-1 group',
                  location.pathname === link.path ?
                    'text-[var(--color-accent)]' :
                    'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                )}>

                {link.label}
                {location.pathname === link.path &&
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--color-accent)]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }} />

                }
                {location.pathname !== link.path &&
                  <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--color-border)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                }
              </Link>
            )}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)] border-2 border-[var(--color-text-primary)] rounded-full hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] transition-all"
              aria-label="Open command palette">

              <Command size={14} />
              <span>CMD+K</span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[var(--color-text-primary)]"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}>

              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden">

            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.nav
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-0 w-full h-[100dvh] bg-[var(--color-bg)] pt-24 pb-8 flex flex-col justify-between overflow-y-auto"
              aria-label="Mobile navigation">

              <div className="flex flex-col items-center justify-center gap-6 flex-grow">
                {navLinks.map((link) =>
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      'text-2xl sm:text-3xl font-display uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] p-2 rounded',
                      location.pathname === link.path ?
                        'text-[var(--color-accent)]' :
                        'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    )}>

                    {link.label}
                  </Link>
                )}
              </div>
              <div className="mx-8 border-t border-[var(--color-border)] pt-4 mt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-[var(--color-text-secondary)] rounded-[var(--radius-md)] hover:bg-[var(--color-surface-hover)] transition-colors">

                  <Command size={16} />
                  Quick Navigate
                </button>
              </div>
            </motion.nav>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}