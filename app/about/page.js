import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Clock,
  Compass,
  MapPin,
  ShieldCheck,
  Target,
  Zap,
} from 'lucide-react';
import AwardsTable from '../components/AwardsTable';
import { AGENCY_INFO, MISSION, VISION, WHO_WE_ARE } from '../../data/pricing';

const VALUES = [
  {
    num: '01',
    title: 'Originality first',
    desc: 'Every build is engineered around your offer and buyers—never recycled agency templates.',
  },
  {
    num: '02',
    title: 'Clarity over clutter',
    desc: 'Sharp hierarchy, direct messaging, and friction-free lead paths that convert.',
  },
  {
    num: '03',
    title: 'Results matter',
    desc: 'Design is measured by inquiries, speed, and retention—not decorative animations.',
  },
  {
    num: '04',
    title: 'Speed with quality',
    desc: 'Focused 12–15 day setup sprints and predictable monthly execution cycles.',
  },
  {
    num: '05',
    title: 'Honest partnership',
    desc: 'Transparent pricing, clear scope limits, and direct access to senior leadership.',
  },
];

const PROCESS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Audit your current site, offer positioning, and conversion bottlenecks.',
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'Sitemap, messaging wireframe, and lead-capture flow design.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Fast, mobile-first Next.js engineering with clean component architecture.',
  },
  {
    num: '04',
    title: 'Automate',
    desc: 'CRM, WhatsApp, calendar booking, and analytics connected end-to-end.',
  },
  {
    num: '05',
    title: 'Grow',
    desc: 'Ongoing monthly optimization, landing page tests, and reporting.',
  },
];

export default function AboutPage() {
  return (
    <div className="pm-subpage-top">
      {/* 01 // HERO */}
      <section className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-hero__grid">
            <div>
              <p className="pm-eyebrow">01 • ABOUT PIXELMUTINY</p>
              <h1 className="pm-h1">
                A focused web &amp; growth team built for outcomes.
              </h1>
              <p className="pm-lead" style={{ marginTop: 18 }}>
                {WHO_WE_ARE.summary}
              </p>

              <div className="pm-hero__actions">
                <Link href="/contact" className="pm-btn pm-btn--primary">
                  <span>Book a Strategy Call</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/works" className="pm-btn pm-btn--outline">
                  View Work
                </Link>
              </div>
            </div>

            <div className="pm-browser-frame">
              <div className="pm-browser-frame__viewport">
                <Image
                  src="/projects/avenor.png"
                  alt="Avenor Logistics client project by PixelMutiny"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="pm-work-card__img"
                />
              </div>
              <div className="pm-browser-frame__badge">
                <div>
                  <div className="pm-browser-frame__caption">{AGENCY_INFO.legalName}</div>
                  <div className="pm-browser-frame__sub">Gurugram, India • Global Remote</div>
                </div>
                <span className="pm-badge pm-badge--soft">Est. 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 // MISSION & VISION */}
      <section className="pm-section pm-section--subtle">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">02 • PURPOSE</p>
            <h2 className="pm-h2">Built to turn websites into reliable growth systems.</h2>
          </div>

          <div className="pm-grid-2">
            <div className="pm-card">
              <div>
                <div style={{ marginBottom: 16 }}>
                  <Target size={24} color="#2563EB" aria-hidden="true" />
                </div>
                <h3 className="pm-h3">Our Mission</h3>
                <p className="pm-body" style={{ marginTop: 12 }}>
                  {MISSION}
                </p>
              </div>
            </div>

            <div className="pm-card">
              <div>
                <div style={{ marginBottom: 16 }}>
                  <Compass size={24} color="#2563EB" aria-hidden="true" />
                </div>
                <h3 className="pm-h3">Our Vision</h3>
                <p className="pm-body" style={{ marginTop: 12 }}>
                  {VISION}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 // CORE VALUES */}
      <section className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">03 • PRINCIPLES</p>
            <h2 className="pm-h2">How we operate.</h2>
          </div>

          <div className="pm-grid-5">
            {VALUES.map((val) => (
              <div key={val.num} className="pm-step-card">
                <span className="pm-step-card__num">{val.num}</span>
                <h3 className="pm-step-card__title">{val.title}</h3>
                <p className="pm-step-card__desc">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 // PROCESS */}
      <section className="pm-section pm-section--subtle">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">04 • PROCESS</p>
            <h2 className="pm-h2">From discovery to monthly growth.</h2>
          </div>

          <div className="pm-grid-5">
            {PROCESS.map((step) => (
              <div key={step.num} className="pm-step-card">
                <span className="pm-step-card__num">{step.num}</span>
                <h3 className="pm-step-card__title">{step.title}</h3>
                <p className="pm-step-card__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // PROJECT ARCHIVE (CLIENT VS CONCEPT) */}
      <section id="ledger" className="pm-section pm-section--white">
        <div className="pm-container">
          <p className="pm-eyebrow">05 • ARCHIVE</p>
          <AwardsTable />
        </div>
      </section>

      {/* 06 // FOUNDER & OFFICE HQ */}
      <section className="pm-section pm-section--subtle pm-section--no-border">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">06 • LEADERSHIP &amp; HQ</p>
            <h2 className="pm-h2">Direct access to the people building your site.</h2>
          </div>

          <div className="pm-grid-2">
            <div className="pm-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div className="pm-founder-strip__avatar" aria-hidden="true">
                  S
                </div>
                <div>
                  <h3 className="pm-h3">{AGENCY_INFO.founderName}</h3>
                  <p style={{ fontSize: 14, color: '#475569', margin: 0 }}>
                    {AGENCY_INFO.founderRole}
                  </p>
                </div>
              </div>
              <p className="pm-body" style={{ marginBottom: 24 }}>
                Leads product strategy, design direction, and client sprint delivery end-to-end. Every launch and monthly retainer is reviewed directly before shipping.
              </p>
              <a
                href={AGENCY_INFO.founderLinkedIn}
                target="_blank"
                rel="noreferrer"
                className="pm-btn pm-btn--outline pm-btn--sm"
                style={{ alignSelf: 'flex-start' }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34M7.86 18.5V10.13H5.07V18.5h2.79z" />
                </svg>
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            <div className="pm-card" style={{ backgroundColor: '#0B0F19', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.12)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span className="pm-eyebrow pm-eyebrow--dark" style={{ marginBottom: 0 }}>
                  Headquarters
                </span>
                <h3 className="pm-h3" style={{ color: '#FFFFFF' }}>
                  {AGENCY_INFO.legalName}
                </h3>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#E2E8F0' }}>
                  <MapPin size={16} color="#60A5FA" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                  <span>{AGENCY_INFO.address}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#E2E8F0' }}>
                  <Clock size={16} color="#60A5FA" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{AGENCY_INFO.hours}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#94A3B8' }}>
                  <ShieldCheck size={16} color="#34D399" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>Direct response within 24 business hours</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#94A3B8' }}>
                  <Zap size={16} color="#60A5FA" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>Serving India, US, UK, UAE &amp; APAC</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pm-cta-banner" style={{ marginTop: 56 }}>
            <h2 className="pm-h2">Ready to work with a focused team?</h2>
            <p>
              Book a 20-minute strategy call to review your website and map the right setup sprint or monthly growth retainer.
            </p>
            <Link href="/contact" className="pm-btn pm-btn--primary pm-btn--lg">
              <span>Book Your Free Call</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
