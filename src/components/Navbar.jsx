import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { business, navLinks } from '../data/business.js';
import { ease } from '../motionPresets.js';

function Brand({ onClick }) {
  return (
    <a href="#home" className="brand" onClick={onClick} aria-label={`${business.wordmark} home`}>
      <span className="brand__word">{business.wordmark}</span>
      <span className="brand__sub">{business.descriptor}</span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  // Morph the header once the hero has mostly scrolled past.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || !els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, Escape to close, trap focus, restore focus.
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const menu = menuRef.current;
    const focusables = () => menu.querySelectorAll('a[href], button:not([disabled])');
    focusables()[0]?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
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
    };
    document.addEventListener('keydown', onKey);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <Brand />
          <nav aria-label="Primary">
            <ul className="nav__links">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <motion.a
            href="#menu"
            className="btn btn--ivory nav__cta"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Menu
          </motion.a>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="mobile-menu__top">
              <Brand onClick={close} />
              <button
                type="button"
                className="nav__toggle"
                aria-label="Close menu"
                onClick={close}
                style={{ color: 'var(--ivory)' }}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <ul className="mobile-menu__list">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.08 + i * 0.05 }}
                >
                  <a href={`#${l.id}`} onClick={close}>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mobile-menu__foot">
              <a href="#menu" className="btn btn--gold" onClick={close}>
                Explore Menu
              </a>
              <p>{business.address.oneLine}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
