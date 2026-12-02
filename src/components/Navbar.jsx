import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { business, navLinks } from '../data/business.js';
import { ease } from '../motionPresets.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const burgerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateNav = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 32);

      // Probe the section directly behind the navbar midpoint
      const probeY = y > 32 ? 32 : 78;
      const probeX = Math.floor(window.innerWidth / 2);
      const stack = document.elementsFromPoint(probeX, probeY);

      for (const el of stack) {
        const themed = el.closest?.('[data-nav-theme]');
        if (themed) {
          const nextTheme = themed.getAttribute('data-nav-theme');
          if (nextTheme === 'dark' || nextTheme === 'light') {
            setTheme(nextTheme);
          }
          if (themed.id) {
            setActiveId(themed.id);
          }
          break;
        }
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateNav);
      }
    };

    updateNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Mobile menu: scroll lock, Escape, Tab trap, return focus
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusableSelector = 'a[href], button:not([disabled])';
    const focusFirst = () => {
      const first = menuRef.current?.querySelector(focusableSelector);
      first?.focus();
    };
    const timer = window.setTimeout(focusFirst, 40);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key === 'Tab' && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll(focusableSelector));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      burgerRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
        data-theme={theme}
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="nav-inner">
          <a href="#home" className="nav-brand">
            <span className="nav-wordmark">{business.wordmark}</span>
            <span className="nav-descriptor">{business.descriptor}</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="nav-link"
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="nav-link-underline"
                      transition={{ duration: 0.3, ease }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a href="#menu" className="nav-cta">
              Explore Menu
            </a>
            <button
              ref={burgerRef}
              type="button"
              className="nav-burger"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={menuRef}
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="mobile-menu-top">
              <span className="nav-wordmark">{business.wordmark}</span>
              <button
                type="button"
                className="mobile-menu-close"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mobile-menu-links" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`mobile-menu-link ${activeId === link.id ? 'is-active' : ''}`}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.06 + i * 0.05, ease }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="mobile-menu-foot">
              <p>{business.address.oneLine}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
