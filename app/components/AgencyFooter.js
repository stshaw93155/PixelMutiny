'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LiveClock from './spec/LiveClock';
import { AGENCY_INFO } from '../../data/pricing';

export default function AgencyFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="pm-footer">
      <div className="pm-container">
        {/* Top Brand + Inline Signup */}
        <div className="pm-footer__top">
          <div>
            <Link href="/" aria-label="PixelMutiny DigiMedia Home" style={{ display: 'inline-block', marginBottom: 14 }}>
              <Image
                src="/img/pixelmutiny-reverse.png"
                alt="PixelMutiny DigiMedia"
                width={148}
                height={30}
                className="pm-nav__logo"
              />
            </Link>
            <p className="pm-body pm-body--dark" style={{ maxWidth: 420 }}>
              Next.js websites, CRM pipelines, and WhatsApp lead automation for service businesses and startups.
            </p>
          </div>

          {!subscribed ? (
            <form onSubmit={handleSubmit} className="pm-footer__signup">
              <label htmlFor="pm-footer-email" className="sr-only">
                Work email for sprint availability updates
              </label>
              <input
                id="pm-footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className="pm-footer__input"
              />
              <button type="submit" className="pm-btn pm-btn--accent" style={{ height: 44 }}>
                Get Updates
              </button>
            </form>
          ) : (
            <p className="pm-mono" style={{ color: 'var(--pm-success-dark)', margin: 0 }}>
              Subscribed. Thanks for joining.
            </p>
          )}
        </div>

        {/* 5-Column Enterprise Sitemap */}
        <div className="pm-footer__cols">
          <div>
            <p className="pm-footer__heading">Launch Sprints</p>
            <ul className="pm-footer__list">
              <li>
                <Link href="/services#sprints" className="pm-footer__link">
                  Conversion Website Sprint
                </Link>
              </li>
              <li>
                <Link href="/services#sprints" className="pm-footer__link">
                  Website + Lead System
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="pm-footer__heading">Retainers</p>
            <ul className="pm-footer__list">
              <li>
                <Link href="/services#retainers" className="pm-footer__link">
                  Site Care &amp; Ops
                </Link>
              </li>
              <li>
                <Link href="/services#retainers" className="pm-footer__link">
                  Growth &amp; Lead Engine
                </Link>
              </li>
              <li>
                <Link href="/services#retainers" className="pm-footer__link">
                  Product &amp; Web Partner
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="pm-footer__heading">Solutions</p>
            <ul className="pm-footer__list">
              <li>
                <Link href="/#capabilities" className="pm-footer__link">
                  Next.js Websites
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="pm-footer__link">
                  CRM &amp; WhatsApp
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="pm-footer__link">
                  SaaS &amp; Dashboards
                </Link>
              </li>
              <li>
                <Link href="/#process" className="pm-footer__link">
                  Delivery Process
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="pm-footer__heading">Work</p>
            <ul className="pm-footer__list">
              <li>
                <Link href="/works" className="pm-footer__link">
                  All Projects (08)
                </Link>
              </li>
              <li>
                <Link href="/works/avenor" className="pm-footer__link">
                  Avenor Logistics
                </Link>
              </li>
              <li>
                <Link href="/works/flow-task" className="pm-footer__link">
                  FlowTask
                </Link>
              </li>
              <li>
                <Link href="/works/veyra-legal" className="pm-footer__link">
                  Veyra Legal
                </Link>
              </li>
              <li>
                <Link href="/works/morrow-house" className="pm-footer__link">
                  Morrow House
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="pm-footer__heading">Studio &amp; Contact</p>
            <ul className="pm-footer__list">
              <li>
                <a href={`mailto:${AGENCY_INFO.email}`} className="pm-footer__link">
                  {AGENCY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-footer__link"
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <Link href="/about" className="pm-footer__link">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="pm-footer__link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="pm-footer__link">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pm-footer__bottom">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px' }}>
            <span>© 2026 {AGENCY_INFO.legalName}</span>
            <span>
              <LiveClock prefix="Delhi NCR, India · IST" />
            </span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="pm-back-top"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
