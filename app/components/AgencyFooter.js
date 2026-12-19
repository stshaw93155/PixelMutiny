'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import { AGENCY_INFO } from '../../data/pricing';

export default function AgencyFooter() {
  const handleBackToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="pm-footer">
      <div className="pm-container pm-footer__main">
        <div className="pm-footer__grid">
          {/* Column 1: Brand */}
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
              High-converting Next.js websites, automated lead systems, and monthly growth retainers for ambitious brands.
            </p>
            <div className="pm-footer__contact-list">
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="pm-footer__contact-link"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{AGENCY_INFO.email}</span>
              </a>
              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="pm-footer__contact-link"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp: {AGENCY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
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

          {/* Column 3: Agency */}
          <div>
            <p className="pm-footer__col-title">Agency</p>
            <ul className="pm-footer__links">
              <li>
                <Link href="/about" className="pm-footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/works" className="pm-footer__link">
                  Selected Work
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

          {/* Column 4: Legal & HQ */}
          <div>
            <p className="pm-footer__col-title">Legal &amp; HQ</p>
            <ul className="pm-footer__links" style={{ marginBottom: 16 }}>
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
            <p className="pm-footer__meta" style={{ marginBottom: 8 }}>
              {AGENCY_INFO.address}
            </p>
            <p className="pm-footer__meta">{AGENCY_INFO.hours}</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pm-container">
        <div className="pm-footer__bottom">
          <p className="pm-footer__copyright">
            © 2026 {AGENCY_INFO.legalName}. All rights reserved.
          </p>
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
