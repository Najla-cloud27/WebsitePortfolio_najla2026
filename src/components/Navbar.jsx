import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../assets/profile/logo-nh-128.png';
import { navLinks } from '../data/site.js';
import ScrollProgress from './ScrollProgress.jsx';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section indicator based on what is currently crossing the viewport centre.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveLink(`#${visible.target.id}`);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.15, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));

    const onScrollEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveLink(navLinks[navLinks.length - 1].href);
      }
    };
    window.addEventListener('scroll', onScrollEnd, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollEnd);
    };
  }, []);

  // Lock page scrolling while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const scrollTo = useCallback((href) => {
    const target = document.querySelector(href);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveLink(href);
    setMobileOpen(false);
  }, []);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    scrollTo(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.07] bg-[#060B1F]/85 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 md:h-[72px]">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, '#home')}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Najla Haura Mumtazah — go to home section"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25 transition-shadow duration-300 group-hover:shadow-primary/50 md:h-10 md:w-10">
              <img src={logo} alt="" className="h-5 w-5 object-contain md:h-6 md:w-6" loading="eager" />
            </span>
            <span className="hidden sm:block">
              <span className="block font-heading text-sm font-bold leading-tight text-white md:text-base">
                Najla Haura
              </span>
              <span className="hidden text-[11px] leading-tight tracking-wider text-text-secondary xl:block">
                Website Developer • Flutter UI
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.035] p-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                aria-current={activeLink === link.href ? 'true' : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 xl:px-4 ${
                  activeLink === link.href ? 'text-white' : 'text-text-secondary hover:text-white'
                }`}
              >
                {activeLink === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/25 to-secondary/25 ring-1 ring-white/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, '#contact')}
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(79,124,255,0.45)] lg:inline-flex"
            >
              Hire Me
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-text-secondary transition-colors hover:text-white lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <ScrollProgress />
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/5 bg-[#060B1F]/97 px-4 pb-6 pt-3 backdrop-blur-xl">
              <div className="space-y-1">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.href)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * index, duration: 0.2 }}
                    aria-current={activeLink === link.href ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      activeLink === link.href
                        ? 'bg-white/10 text-white ring-1 ring-white/10'
                        : 'text-text-secondary hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span className="text-[10px] tracking-widest text-text-secondary/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </motion.a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, '#contact')}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-3.5 text-sm font-semibold text-white"
              >
                Let&apos;s Work Together
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
