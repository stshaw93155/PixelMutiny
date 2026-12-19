'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Retainers', href: '/services#retainers' },
  { label: 'Work', href: '/works' },
  { label: 'About', href: '/about' },
];

export default function HeaderHUD() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const isLinkActive = (href) => {
    if (href === '/services#retainers') return false;
    if (href === '/services') return pathname === '/services';
    if (href === '/works') return pathname === '/works' || pathname?.startsWith('/works/');
    return pathname === href;
  };

  return (
    <>
      <header className={`pm-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="pm-container pm-header__inner">
          <Link
            href="/"
            className="pm-header__brand"
            aria-label="PixelMutiny Home"
          >
            <Image
              src="/img/logo-main.png"
              alt="PixelMutiny"
              width={140}
              height={32}
              priority
              className="pm-header__logo-img"
            />
          </Link>

          <nav className="pm-header__nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`pm-header__link ${isLinkActive(link.href) ? 'is-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pm-header__actions">
            <Link
              href="/contact"
              className="pm-btn pm-btn--primary pm-btn--sm pm-header__cta-desktop"
            >
              Book a Strategy Call
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              className="pm-header__menu-btn"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {isMobileOpen && (
        <nav className="pm-mobile-nav" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className={`pm-mobile-nav__link ${isLinkActive(link.href) ? 'is-active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ marginTop: 8 }}>
            <Link
              href="/contact"
              onClick={() => setIsMobileOpen(false)}
              className="pm-btn pm-btn--primary pm-btn--full"
            >
              Book a Strategy Call
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
