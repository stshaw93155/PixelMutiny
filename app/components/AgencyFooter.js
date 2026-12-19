import Link from 'next/link';
import Image from 'next/image';
import LiveClock from './spec/LiveClock';
import { AGENCY_INFO } from '../../data/pricing';

export default function AgencyFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" aria-label="PixelMutiny DigiMedia Home" style={{ display: 'inline-block', marginBottom: 16 }}>
              <Image
                src="/img/pixelmutiny-reverse.png"
                alt="PixelMutiny DigiMedia"
                width={144}
                height={30}
                className="site-header__logo"
              />
            </Link>
            <p className="t-body t-body--dark" style={{ fontSize: '0.9375rem', maxWidth: 320 }}>
              Next.js websites, CRM setup, and WhatsApp automation for service businesses and startups.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <p className="site-footer__title">Services</p>
            <ul className="site-footer__list">
              <li>
                <Link href="/services#sprints" className="site-footer__link">
                  Launch Sprint
                </Link>
              </li>
              <li>
                <Link href="/services#retainers" className="site-footer__link">
                  Monthly Partner
                </Link>
              </li>
              <li>
                <Link href="/services#retainers" className="site-footer__link">
                  Site Care &amp; Ops
                </Link>
              </li>
              <li>
                <Link href="/services#faq" className="site-footer__link">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio */}
          <div>
            <p className="site-footer__title">Studio</p>
            <ul className="site-footer__list">
              <li>
                <Link href="/works" className="site-footer__link">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/#process" className="site-footer__link">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/about" className="site-footer__link">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="site-footer__link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <p className="site-footer__title">Contact</p>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${AGENCY_INFO.email}`} className="site-footer__link">
                  {AGENCY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__link"
                >
                  WhatsApp: {AGENCY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="t-label t-label--dark" style={{ marginTop: 4 }}>
                Delhi NCR, India
              </li>
              <li className="t-label t-label--dark">
                <LiveClock prefix="Delhi NCR · IST" />
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 {AGENCY_INFO.legalName}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            <Link href="/privacy-policy" className="site-footer__link" style={{ fontSize: '0.75rem', color: 'var(--dark-soft)' }}>
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="site-footer__link" style={{ fontSize: '0.75rem', color: 'var(--dark-soft)' }}>
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
