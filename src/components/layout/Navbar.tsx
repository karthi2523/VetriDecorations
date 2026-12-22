import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { BrandLogo } from '../common/BrandLogo';

export function Navbar() {
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeTop = pathname === '/' && scrollY < 60 && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isHomeTop
            ? 'bg-transparent py-5'
            : 'bg-ivory/95 backdrop-blur-md border-b border-beige-deep/80 py-3.5 shadow-[0_6px_30px_rgba(44,20,25,0.06)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <Link to="/" className="group focus-visible:outline-gold" aria-label={`${siteConfig.brandName} Home`}>
            <BrandLogo tone={isHomeTop ? 'light' : 'dark'} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative text-[12px] uppercase tracking-[0.18em] font-medium transition-colors duration-300 py-1 ${
                    isHomeTop
                      ? isActive
                        ? 'text-gold-light'
                        : 'text-ivory/88 hover:text-gold-light'
                      : isActive
                        ? 'text-burgundy'
                        : 'text-ink/75 hover:text-burgundy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                          isHomeTop ? 'bg-gold-light' : 'bg-gold'
                        }`}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              to="/planner"
              className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-[12px] uppercase tracking-[0.14em] font-medium transition-all duration-300 ${
                isHomeTop
                  ? 'bg-ivory text-burgundy hover:bg-gold-pale'
                  : 'bg-burgundy text-ivory hover:bg-burgundy-mid'
              }`}
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 rounded-sm transition-colors ${
              isHomeTop
                ? 'text-ivory hover:bg-ivory/10'
                : 'text-burgundy hover:bg-beige'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-ivory pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-beige-deep/70">
              {siteConfig.navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 font-serif text-3xl transition-colors ${
                        isActive ? 'text-gold italic' : 'text-burgundy hover:text-gold'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-50" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="mt-10 pt-6 border-t border-beige-deep/70 space-y-4"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-muted">
                Begin Your Celebration
              </p>
              <Link
                to="/planner"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-mid transition-colors"
              >
                <span>Plan Your Wedding</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
