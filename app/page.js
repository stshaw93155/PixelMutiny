import Link from 'next/link';
import {
  BrowserFrame,
  SectionHeader,
  Stat,
} from './components/spec/SpecPrimitives';
import WorkList from './components/spec/WorkList';
import LiveClock from './components/spec/LiveClock';
import Reveal from './components/spec/Reveal';
import { getSpecProjects } from './data/specProjects';
import { AGENCY_INFO } from '../data/pricing';

const PROCESS_COLUMNS = [
  {
    num: '01',
    title: 'Discover',
    items: ['Conversion audit', 'Competitor teardown', 'Goals doc'],
  },
  {
    num: '02',
    title: 'Strategize',
    items: ['Sitemap', 'Messaging hierarchy', 'Wireframes'],
  },
  {
    num: '03',
    title: 'Build',
    items: ['Next.js build', 'CMS setup', 'Responsive QA', 'Speed pass'],
  },
  {
    num: '04',
    title: 'Automate',
    items: ['CRM pipelines', 'WhatsApp capture', 'Calendar booking', 'Analytics events'],
  },
  {
    num: '05',
    title: 'Grow',
    items: ['Monthly CRO tests', 'Landing pages', 'Conversion reporting'],
  },
];

export default function HomePage() {
  const allProjects = getSpecProjects();
  const featuredWork = allProjects.slice(0, 6);
  const heroProject = allProjects[0];

  return (
    <>
      {/* 5.1 HERO (12-col with visible hairline column rules) */}
      <section className="hero">
        <div className="hero__status-bar">
          <div className="container hero__status-inner">
            <span>
              <span className="hero__status-dot" aria-hidden="true" />
              PixelMutiny DigiMedia / Next.js studio / Delhi NCR
            </span>
            <LiveClock prefix="Gurugram, IST" />
          </div>
        </div>

        <div className="container hero__grid-bg">
          <div className="grid-12 hero__main">
            <div className="hero__left">
              <h1 className="t-h1">
                Next.js websites and lead systems, built in weeks, improved every month.
              </h1>

              <p className="t-body hero__sub">
                Design, development, CRM and WhatsApp automation for service businesses, clinics, law firms, D2C brands, and early-stage startups. Live in 2–4 weeks.
              </p>

              <div className="hero__actions">
                <Link href="/contact" className="btn btn--primary">
                  <span>Book a 20-min call</span>
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
                <Link href="/works" className="text-link">
                  <span>See our work</span>
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="hero__right">
              <dl className="facts-list" style={{ marginBottom: 0 }}>
                <div className="facts-list__row">
                  <dt className="facts-list__key">Founded</dt>
                  <dd className="facts-list__val">TODO(real): year</dd>
                </div>
                <div className="facts-list__row">
                  <dt className="facts-list__key">Based</dt>
                  <dd className="facts-list__val">Delhi NCR</dd>
                </div>
                <div className="facts-list__row">
                  <dt className="facts-list__key">Works with</dt>
                  <dd className="facts-list__val">IN · ME · EU · NA</dd>
                </div>
                <div className="facts-list__row">
                  <dt className="facts-list__key">Stack</dt>
                  <dd className="facts-list__val">Next.js · Vercel · Supabase</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="hero__frame-wrap">
            <BrowserFrame
              url={heroProject.urlDisplay}
              src={heroProject.image}
              alt={`${heroProject.name} web platform interface`}
              captionLeft={`${heroProject.name} — ${heroProject.stack}`}
              captionRight={`Launched ${heroProject.year} · Lighthouse mobile: ${heroProject.lighthouse}`}
              priority
              hero
            />
          </div>
        </div>
      </section>

      {/* 5.2 PROOF STRIP (Dark, 4 columns, hairline dividers, honest values) */}
      <section className="section section--dark section--compact" aria-label="Studio numbers">
        <div className="container">
          <div className="proof-grid">
            <Stat value="TODO(real)" label="Sites shipped" />
            <Stat value="TODO(real)" label="Avg. Lighthouse mobile" />
            <Stat value="2–4" label="Avg. launch time (weeks)" />
            <Stat value="TODO(real)" label="Countries served" />
          </div>
        </div>
      </section>

      {/* 5.3 SELECTED WORK (Spec-row list + desktop hover preview) */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeader
              index="01"
              name="Selected Work"
              meta={`${featuredWork.length} Projects`}
            />
            <WorkList items={featuredWork} />
            <div style={{ marginTop: 32 }}>
              <Link href="/works" className="text-link">
                <span>View all work</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.4 SERVICES (Two offers, hairline split, NO cards) */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <SectionHeader index="02" name="Services" meta="Two engagement models" />
            <h2 className="t-h2" style={{ maxWidth: '18ch', marginBottom: 40 }}>
              Launch once, or keep shipping every month.
            </h2>

            <div className="offers-split">
              <div className="offer-col">
                <div>
                  <p className="t-label" style={{ marginBottom: 10 }}>
                    One-time build · 2–4 weeks
                  </p>
                  <h3 className="t-h3" style={{ marginBottom: 12 }}>Launch Sprint</h3>
                  <p className="t-body" style={{ fontSize: '0.9375rem', marginBottom: 24 }}>
                    A custom Next.js website wired for enquiries, tracking, and handoff.
                  </p>
                  <ul className="plain-list">
                    <li>Custom Next.js site (up to 5 pages)</li>
                    <li>Mobile layout and technical SEO setup</li>
                    <li>GA4 and conversion event tracking</li>
                    <li>CRM and WhatsApp capture (Lead System sprint)</li>
                    <li>Booking calendar and email follow-ups</li>
                    <li>Deployment and launch support</li>
                  </ul>
                </div>

                <div>
                  <p className="offer-col__price" style={{ marginBottom: 16 }}>
                    From ₹49,999
                  </p>
                  <Link href="/services#sprints" className="text-link">
                    <span>See full details</span>
                    <span className="btn__arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <div className="offer-col">
                <div>
                  <p className="t-label" style={{ marginBottom: 10 }}>
                    Ongoing retainer · Monthly billing
                  </p>
                  <h3 className="t-h3" style={{ marginBottom: 12 }}>Monthly Partner</h3>
                  <p className="t-body" style={{ fontSize: '0.9375rem', marginBottom: 24 }}>
                    Maintenance, new landing pages, automation upkeep, and dev iterations.
                  </p>
                  <ul className="plain-list">
                    <li>Uptime, security, and dependency updates</li>
                    <li>Speed and SEO health checks</li>
                    <li>New landing pages and funnel tests</li>
                    <li>CRM and WhatsApp workflow upkeep</li>
                    <li>Ad and social creatives (Growth tier)</li>
                    <li>Direct Slack or WhatsApp channel</li>
                  </ul>
                </div>

                <div>
                  <p className="offer-col__price" style={{ marginBottom: 16 }}>
                    From ₹14,999 / month
                  </p>
                  <Link href="/services#retainers" className="text-link">
                    <span>See full details</span>
                    <span className="btn__arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.5 PROCESS (Dark, 5 columns, oversized outlined numerals) */}
      <section id="process" className="section section--dark">
        <div className="container">
          <Reveal>
            <SectionHeader index="03" name="Process" meta="Concrete deliverables" />
            <h2 className="t-h2" style={{ marginBottom: 40, maxWidth: '18ch' }}>
              Five steps from brief to live site.
            </h2>

            <div className="process-grid">
              {PROCESS_COLUMNS.map((col) => (
                <div key={col.num} className="process-col">
                  <p className="process-col__num" aria-hidden="true">
                    {col.num}
                  </p>
                  <h3 className="process-col__title">{col.title}</h3>
                  <ul className="process-col__list">
                    {col.items.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.9 FOUNDER NOTE (No fake testimonials) */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeader index="04" name="Studio" meta="Founder note" />

            <div className="founder-block">
              <div className="founder-photo">
                <span>TODO(real): founder photo of Sumit</span>
              </div>

              <div>
                <h2 className="t-h3" style={{ marginBottom: 16 }}>
                  {AGENCY_INFO.founderName}, Founder
                </h2>
                <p className="t-body" style={{ marginBottom: 24 }}>
                  I design and build every project myself. You talk to me directly, not an account manager. Every build starts with what gets your visitors to message or book a call.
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
          </Reveal>
        </div>
      </section>

      {/* 5.10 FINAL CTA (Dark, centered) */}
      <section className="section section--dark section--no-border">
        <div className="container">
          <div className="cta-center">
            <span className="t-label t-label--dark">[05] CONTACT</span>
            <h2 className="t-h2">Tell us what you&apos;re building.</h2>
            <p className="t-body t-body--dark" style={{ textAlign: 'center' }}>
              20-minute call. We&apos;ll look at your current site and tell you what to fix first.
            </p>
            <div className="cta-center__actions">
              <Link href="/contact" className="btn btn--primary">
                <span>Book a call</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <span>WhatsApp</span>
                <span className="btn__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="t-label t-label--dark" style={{ marginTop: 8 }}>
              We reply within 1 business day.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
