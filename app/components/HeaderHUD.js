'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { num: '01', label: 'Services', href: '/services' },
  { num: '02', label: 'Work', href: '/works' },
  { num: '03', label: 'Process', href: '/#process' },
  { num: '04', label: 'About', href: '/about' },
  { num: '05', label: 'Contact', href: '/contact' },
];

export default function HeaderHUD() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === '/#process') return false;
    if (href === '/works') return pathname === '/works' || pathname?.startsWith('/works/');
    return pathname === href;
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link href="/" className="site-header__brand" aria-label="PixelMutiny Home">
            <Image
              src="/img/logo-main.png"
              alt="PixelMutiny DigiMedia"
              width={136}
              height={28}
              priority
              className="site-header__logo"
            />
          </Link>

          <div className="site-header__right">
            <nav className="site-header__nav" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`site-header__link ${isActive(link.href) ? 'is-active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link href="/contact" className="btn btn--primary btn--sm site-header__cta">
              Book a call
            </Link>

            <button
              type="button"
              className="site-header__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <span className="site-header__menu-line" />
              <span className="site-header__menu-line" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="mobile-menu__top">
            <Link href="/" onClick={() => setMenuOpen(false)} aria-label="PixelMutiny Home">
              <Image
                src="/img/logo-main.png"
                alt="PixelMutiny DigiMedia"
                width={136}
                height={28}
                className="site-header__logo"
              />
            </Link>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              Close
            </button>
          </div>

          <nav className="mobile-menu__links" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="mobile-menu__link"
              >
                <span className="mobile-menu__num">{link.num}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn btn--primary btn--full"
            >
              <span>Book a 20-min call</span>
              <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
