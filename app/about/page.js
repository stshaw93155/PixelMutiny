import Link from 'next/link';
import { AGENCY_INFO } from '../../data/pricing';

const STACK_LIST = [
  { group: 'Frontend', items: 'Next.js (App Router), React, TypeScript, Tailwind CSS' },
  { group: 'Backend & Data', items: 'Supabase, REST APIs, Server Actions, Resend' },
  { group: 'Hosting & Analytics', items: 'Vercel, GA4, Google Search Console' },
  { group: 'Payments', items: 'Razorpay / UPI Autopay (India), Stripe (International)' },
  { group: 'Automation', items: 'CRM pipelines, WhatsApp lead routing, calendar booking' },
  { group: 'Design', items: 'Figma design systems, responsive prototypes' },
];

export default function AboutPage() {
  return (
    <>
      <section className="pm-page-hero">
        <div className="pm-container">
          <p className="pm-eyebrow pm-eyebrow--dark">About PixelMutiny</p>
          <h1 className="pm-h1 pm-h1--dark" style={{ maxWidth: '18ch' }}>
            A small engineering and design studio in Delhi NCR.
          </h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 18 }}>
            PixelMutiny DigiMedia builds Next.js websites, CRM pipelines, and WhatsApp automation for service businesses, clinics, law firms, D2C brands, and early-stage startups.
          </p>
        </div>
      </section>

      <section className="pm-band">
        <div className="pm-container">
          <div className="pm-founder">
            <div className="pm-founder__photo">
              <span>TODO(real): studio / desk photo</span>
            </div>
            <div>
              <p className="pm-eyebrow">How the studio works</p>
              <h2 className="pm-h3" style={{ marginBottom: 14 }}>
                Direct founder delivery
              </h2>
              <p className="pm-body" style={{ marginBottom: 14 }}>
                I design and build every project myself. You work directly with me from discovery through launch and monthly updates—no handoffs to junior teams.
              </p>
              <p className="pm-body" style={{ marginBottom: 22 }}>
                We use AI tools quietly for faster research, testing, and lead-routing workflows. Every layout, line of copy, and pull request is reviewed by hand before shipping.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={AGENCY_INFO.founderLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-btn pm-btn--outline pm-btn--sm"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-btn pm-btn--outline pm-btn--sm"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pm-band pm-band--alt">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">Stack &amp; Tools</p>
            <h2 className="pm-h2">Production defaults.</h2>
          </div>

          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Area</th>
                  <th>Tools</th>
                </tr>
              </thead>
              <tbody>
                {STACK_LIST.map((row) => (
                  <tr key={row.group}>
                    <td className="pm-mono" style={{ color: 'var(--pm-ink-soft)' }}>
                      {row.group}
                    </td>
                    <td>{row.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pm-cta-band">
        <div className="pm-container">
          <div className="pm-cta-split">
            <div style={{ maxWidth: 600 }}>
              <h2 className="pm-h2 pm-h2--dark" style={{ marginBottom: 10 }}>
                Tell us what you&apos;re building.
              </h2>
              <p className="pm-lead pm-lead--dark">
                20-minute call. We reply within 1 business day.
              </p>
            </div>
            <div className="pm-cta-actions">
              <Link href="/contact" className="pm-btn pm-btn--accent">
                <span>Book a call</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/works" className="pm-btn pm-btn--outline-dark">
                <span>See our work</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
