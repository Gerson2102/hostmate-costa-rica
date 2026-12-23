'use client';

import { useState, useEffect, useRef, type CSSProperties } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { usePrefersReducedMotion } from '@/lib/useIsMobile';
import { LanguageSwitcher } from './LanguageSwitcher';

// All navigable section IDs in page order (kept full for IntersectionObserver)
const SECTION_IDS = [
  'nosotros',
  'equipo',
  'servicios',
  'propiedades',
  'testimonios',
  'agendar',
  'trabaja-con-nosotros',
];

const CALENDLY = 'https://calendly.com/hostmatecostarica-info/30min';
const EASE = [0.19, 1, 0.22, 1] as const;

// Letters that roll away one by one as the bar folds (.roll in globals.css). The link carries the name for screen readers.
function Roll({ text }: { text: string }) {
  return (
    <span className="roll" aria-hidden="true">
      {[...text].map((letter, i) => (
        <span key={i} style={{ '--i': i } as CSSProperties}>{letter}</span>
      ))}
    </span>
  );
}

/** See-through over the hero. Scrolling down folds it into an "hm" badge; scrolling up, pointing or tabbing to it unfolds it. */
export function Navigation() {
  const { t } = useLanguage();
  const reduceMotion = usePrefersReducedMotion();
  const [atTop, setAtTop] = useState(true);
  const [folded, setFolded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const visibleSections = useRef(new Set<string>());
  const isScrollingToSection = useRef(false);

  const navLinks = [
    { label: t.nav.about, href: '#nosotros' },
    { label: t.nav.services, href: '#servicios' },
    { label: t.nav.marketStudy, href: t.marketStudy.path },
    { label: t.nav.properties, href: '#propiedades' },
    { label: t.nav.testimonials, href: '#testimonios' },
    { label: t.nav.contact, href: '#agendar' },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setAtTop(y < 40);
      if (y < 120) setFolded(false);
      // lastY only moves on a real change of position, so slow scrolling still adds up
      if (Math.abs(y - lastY) < 6) return;
      if (y >= 120 && !isScrollingToSection.current) setFolded(y > lastY);
      lastY = y;
    };
    const handleScroll = () => {
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.current.add(entry.target.id);
          } else {
            visibleSections.current.delete(entry.target.id);
          }
        }
        const topVisible = SECTION_IDS.find((id) => visibleSections.current.has(id));
        setActiveSection(topVisible ?? '');
      },
      { threshold: 0.05, rootMargin: '-80px 0px -35% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // While the menu covers the page: no scrolling behind it, and Escape closes it
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // Stay unfolded while the page glides to the chosen section
  const handleNavClick = () => {
    isScrollingToSection.current = true;
    setFolded(false);
    setMenuOpen(false);
    setTimeout(() => {
      isScrollingToSection.current = false;
    }, 1200);
  };

  const renderLink = (link: (typeof navLinks)[number]) => (
    <a
      key={link.href}
      href={link.href}
      onClick={handleNavClick}
      aria-label={link.label}
      className="nav-link relative px-3 py-2 text-sm font-medium whitespace-nowrap"
    >
      <Roll text={link.label} />
      <span
        className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary transition-[opacity,scale] duration-300 ${
          activeSection === link.href.slice(1) ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
        }`}
      />
    </a>
  );

  return (
    <nav className="fixed inset-x-0 top-0 z-50 py-4 pointer-events-none">
      <div className="hero-rise relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="nav-bar pointer-events-auto"
          data-clear={atTop || menuOpen}
          data-folded={folded && !menuOpen}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setFolded(false);
          }}
          onFocus={(e) => {
            if (e.target.matches(':focus-visible')) setFolded(false);
          }}
        >
          <div className="nav-side flex-1 basis-0 min-w-0 overflow-clip p-1 flex items-center">
            <LanguageSwitcher />
            <div className="hidden xl:flex ml-auto mr-3">{navLinks.slice(0, 3).map(renderLink)}</div>
          </div>

          <a
            href="#"
            aria-label="Hostmate"
            className="shrink-0 px-1 text-xl font-bold tracking-tight"
            onClick={(e) => {
              // Touch has no hover: the first tap on the badge unfolds it
              if (folded) {
                e.preventDefault();
                setFolded(false);
              }
            }}
          >
            h<span className="nav-tuck"><span>ost</span></span>
            {/* Coral is unreadable over the film, so the logo is all white there */}
            <span className={`transition-colors duration-300 ${atTop && !menuOpen ? '' : 'text-primary'}`}>m<span className="nav-tuck"><span>ate</span></span></span>
          </a>

          <div className="nav-side flex-1 basis-0 min-w-0 overflow-clip p-1 flex items-center justify-end">
            <div className="hidden xl:flex mr-auto ml-3">{navLinks.slice(3).map(renderLink)}</div>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.bookConsultation}
              className="hidden xl:block shrink-0 bg-primary-dark hover:bg-[#A93A30] text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-300"
            >
              <Roll text={t.nav.bookConsultation} />
            </a>
            <button
              type="button"
              className="xl:hidden shrink-0 grid place-items-center w-11 h-11 -mr-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              aria-expanded={menuOpen}
            >
              <Menu
                className={`col-start-1 row-start-1 w-6 h-6 transition-[opacity,rotate,scale] duration-300 ${menuOpen ? 'opacity-0 rotate-90 scale-75' : ''}`}
                aria-hidden="true"
              />
              <X
                className={`col-start-1 row-start-1 w-6 h-6 transition-[opacity,rotate,scale] duration-300 ${menuOpen ? '' : 'opacity-0 -rotate-90 scale-75'}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Phone and tablet menu: a full-screen panel that slides down behind the bar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-lenis-prevent
            className="xl:hidden fixed inset-0 overflow-y-auto bg-foreground text-white pointer-events-auto px-6 sm:px-10 pt-28 pb-10 flex flex-col justify-between gap-8"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
          >
            <div>
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.15 + i * 0.05, duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                  className="block py-3.5 border-b border-white/15 text-3xl sm:text-4xl font-semibold tracking-tight"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="block bg-primary-dark text-white px-6 py-4 rounded-full text-lg font-semibold text-center"
            >
              {t.nav.bookConsultation}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
