import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { BrandLogo } from '../common/BrandLogo';

export function SpatialNavbar() {
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroTop = pathname === '/' && scrollY < 70 && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 pointer-events-none"
      >
        <div
          className={`pointer-events-auto max-w-[1400px] mx-auto rounded-full px-4 sm:px-7 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-500 ${
            isHeroTop ? 'glass-dark' : 'glass-light'
          }`}
        >
          <Link
            to="/"
            className="group shrink-0"
            aria-label={`${siteConfig.brandName} Home`}
          >
            <BrandLogo tone={isHeroTop ? 'light' : 'dark'} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-300 ${
                    isHeroTop
                      ? isActive
                        ? 'text-espresso'
                        : 'text-ivory/88 hover:text-gold-light'
                      : isActive
                        ? 'text-ivory'
                        : 'text-ink/80 hover:text-burgundy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="spatial-nav-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className={`absolute inset-0 rounded-full -z-0 ${
                          isHeroTop ? 'bg-gold-light' : 'bg-burgundy'
                        }`}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:flex items-center shrink-0">
            <Link
              to="/planner"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-medium transition-all duration-300 ${
                isHeroTop
                  ? 'bg-ivory text-burgundy hover:bg-gold-pale'
                  : 'bg-burgundy text-ivory hover:bg-burgundy-mid'
              }`}
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden p-2 rounded-full transition-colors ${
              isHeroTop
                ? 'text-ivory hover:bg-ivory/15'
                : 'text-burgundy hover:bg-beige'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(18px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 xl:hidden bg-ivory/94 pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-beige-deep/70"
            >
              {siteConfig.navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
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
                    <ArrowUpRight className="w-5 h-5 opacity-55" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.35 }}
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
