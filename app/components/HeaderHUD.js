'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import LiveClock from './spec/LiveClock';
import { AGENCY_INFO } from '../../data/pricing';

const SERVICES_DROPDOWN = [
  {
    title: 'Launch Sprints',
    desc: 'Fixed-scope Next.js sites live in 2–4 weeks. From ₹49,999.',
    href: '/services#sprints',
  },
  {
    title: 'Monthly Retainers',
    desc: 'Site care, landing page tests, CRM upkeep. From ₹14,999/mo.',
    href: '/services#retainers',
  },
  {
    title: 'CRM & WhatsApp Automation',
    desc: 'Lead routing, booking calendars, and email follow-ups.',
    href: '/contact?plan=lead-system-sprint',
  },
  {
    title: 'Compare Plans & FAQ',
    desc: 'Full tier table, ownership terms, and billing details.',
    href: '/services#faq',
  },
];

const WORK_DROPDOWN = [
  {
    title: 'All Work (08)',
    desc: 'Filterable index of client projects and concept studies.',
    href: '/works',
  },
  {
    title: 'Avenor Logistics',
    desc: 'Operations dashboard & dispatch routing platform.',
    href: '/works/avenor',
  },
  {
    title: 'FlowTask',
    desc: 'Kanban workspace & sprint tracking SaaS app.',
    href: '/works/flow-task',
  },
  {
    title: 'Veyra Legal',
    desc: 'Corporate advisory site & practice directories.',
    href: '/works/veyra-legal',
  },
];

export default function HeaderHUD() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <div className="pm-header-wrap" ref={navRef}>
      {/* Top Dark Announcement Strip */}
      <div className="pm-announce">
        <div className="pm-container pm-announce__inner">
          <span className="pm-announce__left">
            <span className="pm-announce__dot" aria-hidden="true" />
            <span>Next.js websites &amp; lead automation · Fixed-scope sprints in 2–4 weeks</span>
          </span>
          <span className="pm-announce__right">
            <LiveClock prefix="Delhi NCR, IST" />
            <span aria-hidden="true">|</span>
            <Link href="/contact" className="pm-announce__link">
              Book a 20-min call →
            </Link>
          </span>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className={`pm-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="pm-container pm-nav__inner">
          <Link href="/" className="pm-nav__brand" aria-label="PixelMutiny DigiMedia Home">
            <Image
              src="/img/logo-main.png"
              alt="PixelMutiny DigiMedia"
              width={138}
              height={28}
              priority
              className="pm-nav__logo"
            />
          </Link>

          <nav className="pm-nav__menu" aria-label="Primary navigation">
            {/* Services Dropdown */}
            <div className="pm-nav__item">
              <button
                type="button"
                className={`pm-nav__trigger ${pathname === '/services' ? 'is-active' : ''}`}
                aria-expanded={openDropdown === 'services'}
                aria-controls="dropdown-services"
                onClick={() => toggleDropdown('services')}
              >
                <span>Services</span>
                <span className="pm-nav__caret" aria-hidden="true">▾</span>
              </button>
              {openDropdown === 'services' && (
                <div id="dropdown-services" className="pm-dropdown" role="menu">
                  {SERVICES_DROPDOWN.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className="pm-dropdown__link"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="pm-dropdown__title">{item.title}</span>
                      <span className="pm-dropdown__desc">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Work Dropdown */}
            <div className="pm-nav__item">
              <button
                type="button"
                className={`pm-nav__trigger ${pathname?.startsWith('/works') ? 'is-active' : ''}`}
                aria-expanded={openDropdown === 'work'}
                aria-controls="dropdown-work"
                onClick={() => toggleDropdown('work')}
              >
                <span>Work</span>
                <span className="pm-nav__caret" aria-hidden="true">▾</span>
              </button>
              {openDropdown === 'work' && (
                <div id="dropdown-work" className="pm-dropdown" role="menu">
                  {WORK_DROPDOWN.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className="pm-dropdown__link"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="pm-dropdown__title">{item.title}</span>
                      <span className="pm-dropdown__desc">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/#process" className="pm-nav__trigger">
              Process
            </Link>

            <Link
              href="/about"
              className={`pm-nav__trigger ${pathname === '/about' ? 'is-active' : ''}`}
            >
              About
            </Link>

            <Link
              href="/contact"
              className={`pm-nav__trigger ${pathname === '/contact' ? 'is-active' : ''}`}
            >
              Contact
            </Link>
          </nav>

          <div className="pm-nav__actions">
            <a
              href={AGENCY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-nav__wa"
            >
              WhatsApp ↗
            </a>

            <Link href="/contact" className="pm-btn pm-btn--accent pm-btn--sm pm-nav__desktop-action">
              Book a Call
            </Link>

            <button
              type="button"
              className="pm-nav__mobile-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              <span className="pm-nav__mobile-bar" />
              <span className="pm-nav__mobile-bar" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Drawer */}
      {mobileOpen && (
        <div className="pm-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <nav className="pm-mobile-drawer__group" aria-label="Mobile navigation">
            <Link href="/services" className="pm-mobile-drawer__link" onClick={() => setMobileOpen(false)}>
              <span>Services &amp; Retainers</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services#sprints" className="pm-mobile-drawer__link" onClick={() => setMobileOpen(false)}>
              <span>Launch Sprints</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/works" className="pm-mobile-drawer__link" onClick={() => setMobileOpen(false)}>
              <span>Work &amp; Case Studies</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/#process" className="pm-mobile-drawer__link" onClick={() => setMobileOpen(false)}>
              <span>Process</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/about" className="pm-mobile-drawer__link" onClick={() => setMobileOpen(false)}>
              <span>About</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/contact" className="pm-mobile-drawer__link" onClick={() => setMobileOpen(false)}>
              <span>Contact</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Link href="/contact" className="pm-btn pm-btn--accent pm-btn--full" onClick={() => setMobileOpen(false)}>
              <span>Book a 20-min call</span>
              <span className="pm-btn__arrow" aria-hidden="true">→</span>
            </Link>
            <a
              href={AGENCY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn pm-btn--outline pm-btn--full"
            >
              Message on WhatsApp ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
