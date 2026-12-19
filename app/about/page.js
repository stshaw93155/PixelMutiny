import Link from 'next/link';
import { SectionHeader } from '../components/spec/SpecPrimitives';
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
      <section className="section section--compact">
        <div className="container">
          <SectionHeader index="01" name="About" meta="PixelMutiny DigiMedia" />
          <h1 className="t-h1 t-h1--inner" style={{ maxWidth: '18ch' }}>
            A small engineering and design studio in Delhi NCR.
          </h1>
          <p className="t-body" style={{ marginTop: 20 }}>
            PixelMutiny DigiMedia builds Next.js websites, CRM setups, and WhatsApp lead workflows for service businesses, clinics, law firms, D2C brands, and early-stage startups.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeader index="02" name="Founder" meta="Direct contact" />
          <div className="founder-block">
            <div className="founder-photo">
              <span>TODO(real): studio / desk photo</span>
            </div>
            <div>
              <h2 className="t-h3" style={{ marginBottom: 16 }}>
                How the studio works
              </h2>
              <p className="t-body" style={{ marginBottom: 16 }}>
                I design and build every project myself. You work directly with me from discovery through launch and monthly updates—no handoffs to junior teams.
              </p>
              <p className="t-body" style={{ marginBottom: 24 }}>
                We use AI tools quietly for faster research, testing, and lead-routing workflows. Every layout, line of copy, and pull request is reviewed by hand before shipping.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
                <a
                  href={AGENCY_INFO.founderLinkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  <span>LinkedIn</span>
                  <span className="btn__arrow" aria-hidden="true">↗</span>
                </a>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  <span>WhatsApp</span>
                  <span className="btn__arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader index="03" name="Stack & Tools" meta="Production defaults" />
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th style={{ width: '30%' }}>Area</th>
                  <th>Tools</th>
                </tr>
              </thead>
              <tbody>
                {STACK_LIST.map((row) => (
                  <tr key={row.group}>
                    <td className="t-label" style={{ paddingTop: 18 }}>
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

      <section className="section section--dark section--no-border">
        <div className="container">
          <div className="cta-center">
            <span className="t-label t-label--dark">[04] CONTACT</span>
            <h2 className="t-h2">Tell us what you&apos;re building.</h2>
            <p className="t-body t-body--dark" style={{ textAlign: 'center' }}>
              20-minute call. We reply within 1 business day.
            </p>
            <div className="cta-center__actions">
              <Link href="/contact" className="btn btn--primary">
                <span>Book a call</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/works" className="btn btn--secondary">
                <span>See our work</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
