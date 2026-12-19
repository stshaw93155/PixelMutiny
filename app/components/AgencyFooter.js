'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { AGENCY_INFO } from '../../data/pricing';

export default function AgencyFooter() {
  const [istTime, setIstTime] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('--:--:--');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBackToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubscribed(true);
      setEmail('');
    }, 350);
  };

  return (
    <footer className="pm-footer">
      <div className="pm-container">
        {/* Top Row: Brand + Signup | 2 Compact Offer Cards */}
        <div className="pm-footer__top">
          <div>
            <Link
              href="/"
              className="pm-footer__brand-link"
              aria-label="PixelMutiny DigiMedia Home"
            >
              <Image
                src="/img/pixelmutiny-reverse.png"
                alt="PixelMutiny DigiMedia"
                width={150}
                height={32}
                className="pm-header__logo-img"
              />
            </Link>
            <p className="pm-footer__desc">
              Your web engineering and monthly growth partner—from high-converting Next.js sites to automated lead systems.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="pm-footer__form">
                <label htmlFor="footer-audit-email" className="sr-only">
                  Work email for site audit and sprint updates
                </label>
                <input
                  id="footer-audit-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className="pm-footer__input"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="pm-btn pm-btn--white pm-btn--sm"
                >
                  {submitting ? 'Saving...' : 'Subscribe'}
                </button>
              </form>
            ) : (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 16px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#6EE7B7',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <Check size={15} aria-hidden="true" />
                <span>Subscribed. We&apos;ll share sprint slots soon.</span>
              </div>
            )}
          </div>

          <div className="pm-footer__offer-stack">
            <Link href="/services#sprints" className="pm-footer__offer-card">
              <div>
                <span className="pm-badge pm-badge--dark-glass">One-Time Build</span>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', margin: '14px 0 6px' }}>
                  Launch Sprints
                </p>
                <p style={{ fontSize: 13, lineHeight: 1.5, color: '#A1A1AA', margin: 0 }}>
                  Next.js websites &amp; lead systems live in 2–4 weeks. From ₹49,999.
                </p>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>
                <span>Explore sprints</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/services#retainers"
              className="pm-footer__offer-card pm-footer__offer-card--gold"
            >
              <div>
                <span className="pm-badge pm-badge--gold">Recurring Growth</span>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', margin: '14px 0 6px' }}>
                  Monthly Retainers
                </p>
                <p style={{ fontSize: 13, lineHeight: 1.5, color: '#A1A1AA', margin: 0 }}>
                  Care, conversion tests, automation &amp; dev iterations. From ₹14,999/mo.
                </p>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#F3D58D' }}>
                <span>Compare plans</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        {/* Middle Links Row: 3 Clean Columns */}
        <div className="pm-footer__mid">
          <div>
            <p className="pm-footer__col-title">Services</p>
            <ul className="pm-footer__links">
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
            <p className="pm-footer__col-title">Agency</p>
            <ul className="pm-footer__links">
              <li>
                <Link href="/works" className="pm-footer__link">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="pm-footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#process" className="pm-footer__link">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="pm-footer__link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="pm-footer__col-title">Direct &amp; HQ</p>
            <ul className="pm-footer__links">
              <li>
                <a href={`mailto:${AGENCY_INFO.email}`} className="pm-footer__link" style={{ color: '#FFFFFF' }}>
                  {AGENCY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="pm-footer__link"
                  style={{ color: '#FFFFFF' }}
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
              </li>
              <li style={{ fontSize: 13, lineHeight: 1.6, color: '#A1A1AA' }}>
                {AGENCY_INFO.address}
              </li>
              <li style={{ fontSize: 13, color: '#A1A1AA' }}>
                {AGENCY_INFO.hours}
              </li>
            </ul>
            <div className="pm-footer__clock" aria-live="off">
              <span className="pm-footer__clock-dot" aria-hidden="true" />
              <span>Delhi NCR — {istTime || 'IST'}</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pm-footer__bottom">
          <div className="pm-footer__legal">
            <span>© 2026 {AGENCY_INFO.legalName}. All rights reserved.</span>
            <Link href="/privacy-policy" className="pm-footer__link">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="pm-footer__link">
              Terms of Use
            </Link>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="pm-footer__back-top"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
