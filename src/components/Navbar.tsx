import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { childrenOf, MENU_GROUPS, SERVICE_LABELS, subPath } from '../data/serviceTree';
import { FaguansLogo, AnimatedCornerArrow, CornerArrow } from './Icons';
import { RollingText } from './MotionPrimitives';

interface NavbarProps {
  onNavigateHome: (scrollTo?: string) => void;
  onOpenContact: (defaultService?: string) => void;
}

/** Flat, crawlable top-level links (Services gets its own dropdown) */
const LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services', hasMenu: true },
  { label: 'Our Works', href: '/works' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

/** Plan B grouped menu: clickable parent headings with their child pages */
const MENU = MENU_GROUPS.map((id) => ({
  label: SERVICE_LABELS[id],
  href: `/services/${id}`,
  children: childrenOf(id).map((c) => ({ label: c.label, href: subPath(c) })),
}));
const MENU_FOOT = [
  { label: SERVICE_LABELS['interior-design-contracting'], href: '/services/interior-design-contracting' },
  { label: 'View all services', href: '/services' },
];

const isActive = (href: string) => {
  const path = window.location.pathname;
  return path === href || path.startsWith(`${href}/`);
};

const linkCls = (active: boolean) =>
  `whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
    active ? 'border-[#1C1C1E]' : 'border-transparent hover:border-[#1C1C1E]'
  }`;

/**
 * In-flow navbar + a pinned copy that slides in once the page scrolls past it.
 * The pinned copy is portaled to <body> so page-level transforms can't break position: fixed.
 * Props kept for call-site compatibility; every link is a plain <a href> that App routes client-side.
 */
export function Navbar(_props: NavbarProps) {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > 160);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <NavBar />
      {createPortal(
        <AnimatePresence>
          {pinned && (
            <motion.div
              initial={{ y: -110, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -110, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-3 sm:top-4 z-50"
            >
              <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
                <NavBar />
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

function NavBar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const closeMenus = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="relative z-30 w-full">
      <div className="bg-white px-5 py-3.5 md:px-7 md:py-4 flex items-center justify-between gap-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <a href="/" onClick={closeMenus} aria-label="Faguans home" className="whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80">
          <FaguansLogo variant="dark" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#1C1C1E]">
          {LINKS.filter((l) => l.href !== '/contact').map((link) =>
            link.hasMenu ? (
              <div
                key={link.href}
                ref={servicesRef}
                className="flex items-center gap-1"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <a href={link.href} onClick={closeMenus} aria-current={isActive(link.href) ? 'page' : undefined} className={linkCls(isActive(link.href))}>
                  {link.label}
                </a>
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  aria-label="Show service pages"
                  className="p-1 cursor-pointer"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      id="services-menu"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 top-full pt-3 z-50"
                    >
                      <div className="bg-white border border-[#1C1C1E]/10 shadow-[0_18px_48px_rgba(20,20,22,0.16)] p-6 xl:p-8">
                        <div className="grid grid-cols-4 gap-6 xl:gap-10">
                          {MENU.map((group) => (
                            <div key={group.href}>
                              <a
                                href={group.href}
                                onClick={closeMenus}
                                className="flex items-center gap-2 pb-3 mb-2 border-b border-[#1C1C1E]/12 font-display text-[15px] font-semibold text-[#1C1C1E] hover:underline"
                              >
                                {group.label}
                                <CornerArrow className="w-3 h-3 opacity-50 shrink-0" />
                              </a>
                              <ul>
                                {group.children.map((c) => (
                                  <li key={c.href}>
                                    <a href={c.href} onClick={closeMenus} className="block py-2 text-sm font-normal text-[#525252] hover:text-[#1C1C1E] hover:underline">
                                      {c.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-[#1C1C1E]/12 flex flex-wrap items-center justify-between gap-4">
                          {MENU_FOOT.map((l) => (
                            <a key={l.href} href={l.href} onClick={closeMenus} className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1E] hover:underline">
                              {l.label}
                              <CornerArrow className="w-3 h-3 opacity-50 shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a key={link.href} href={link.href} onClick={closeMenus} aria-current={isActive(link.href) ? 'page' : undefined} className={linkCls(isActive(link.href))}>
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            className="group griho-btn-dark hidden lg:inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium whitespace-nowrap shrink-0"
          >
            <RollingText text="Book Consultation" />
            <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1C1E] hover:bg-[#F3F3F2] active:scale-95 transition-all duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.75} /> : <Menu className="w-6 h-6" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-3 bg-white px-6 py-7 sm:px-8 sm:py-8 shadow-[0_20px_50px_rgba(0,0,0,0.22)] max-h-[calc(100dvh-7rem)] overflow-y-auto"
          >
            <ul className="flex flex-col">
              {LINKS.map((link) => (
                <li key={link.href}>
                  {link.hasMenu ? (
                    <>
                      <div className="flex items-center justify-between">
                        <a href={link.href} onClick={closeMenus} className="py-2.5 text-base font-medium text-[#1C1C1E] min-h-[44px] flex items-center">
                          {link.label}
                        </a>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Show service pages"
                          className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${mobileServicesOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                        <div className="overflow-hidden">
                          {MENU.map((group) => (
                            <div key={group.href} className="pt-2 pb-1">
                              <a href={group.href} onClick={closeMenus} className="px-3 py-2.5 min-h-[44px] text-sm font-semibold text-[#1C1C1E] bg-[#F8F8F7] hover:bg-[#1C1C1E] hover:text-white transition-colors flex items-center justify-between">
                                {group.label}
                                <CornerArrow className="w-3 h-3 opacity-50 shrink-0" />
                              </a>
                              <ul className="pl-3">
                                {group.children.map((c) => (
                                  <li key={c.href}>
                                    <a href={c.href} onClick={closeMenus} className="px-3 py-2 min-h-[40px] text-sm text-[#525252] hover:text-[#1C1C1E] flex items-center">
                                      {c.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {MENU_FOOT.map((l) => (
                            <a key={l.href} href={l.href} onClick={closeMenus} className="mt-2 px-3 py-2.5 min-h-[44px] text-sm font-semibold text-[#1C1C1E] bg-[#F8F8F7] hover:bg-[#1C1C1E] hover:text-white transition-colors flex items-center justify-between">
                              {l.label}
                              <CornerArrow className="w-3 h-3 opacity-50 shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <a href={link.href} onClick={closeMenus} className="py-2.5 text-base font-medium text-[#1C1C1E] hover:text-[#525252] transition-colors min-h-[44px] flex items-center">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              onClick={closeMenus}
              className="group griho-btn-dark mt-6 inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium min-h-[44px]"
            >
              <RollingText text="Book Consultation" />
              <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
