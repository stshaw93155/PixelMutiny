import Link from 'next/link';
import Image from 'next/image';
import HeroConsole from './components/druva/HeroConsole';
import WorkloadShowcase from './components/druva/WorkloadShowcase';
import { getSpecProjects } from './data/specProjects';
import { AGENCY_INFO, GATEWAY_SPRINTS, MONTHLY_RETAINER_PLANS, formatPrice } from '../data/pricing';

const STUDIO_PILLARS = [
  {
    num: '01',
    title: 'Single stack, fewer handoffs',
    desc: 'Design, Next.js build, SEO setup, CRM integration, and WhatsApp lead routing handled in one repo and one team.',
  },
  {
    num: '02',
    title: 'Fixed scope & plain pricing',
    desc: 'Launch sprints start at ₹49,999 with a defined timeline. Monthly plans run from ₹14,999 to ₹74,999 with capped scope.',
  },
  {
    num: '03',
    title: 'Direct founder delivery',
    desc: 'You work directly with Sumit from kickoff to launch and monthly reviews—no handoff to account managers.',
  },
];

const DELIVERY_FLOW = [
  {
    num: '01',
    title: 'Discover',
    items: ['Conversion audit', 'Competitor teardown', 'Scope & goals doc'],
  },
  {
    num: '02',
    title: 'Strategize',
    items: ['Sitemap', 'Copy hierarchy', 'Wireframes'],
  },
  {
    num: '03',
    title: 'Build',
    items: ['Next.js build', 'CMS setup', 'Responsive QA', 'Speed pass'],
  },
  {
    num: '04',
    title: 'Automate',
    items: ['CRM pipelines', 'WhatsApp capture', 'Calendar booking', 'GA4 events'],
  },
  {
    num: '05',
    title: 'Grow',
    items: ['Monthly CRO tests', 'New landing pages', 'Status reporting'],
  },
];

export default function HomePage() {
  const allProjects = getSpecProjects();
  const spotlight = allProjects.find((p) => p.slug === 'avenor') || allProjects[0];
  const secondaryProjects = allProjects.filter(
    (p) => ['flow-task', 'veyra-legal', 'morrow-house'].includes(p.slug)
  );

  return (
    <>
      {/* 1. SPLIT ENTERPRISE HERO (Obsidian #0B0B0C + Interactive Console) */}
      <section className="pm-hero">
        <div className="pm-container">
          <div className="pm-hero__grid">
            <div>
              <p className="pm-eyebrow pm-eyebrow--dark">
                Next.js Engineering Studio · Delhi NCR
              </p>
              <h1 className="pm-h1 pm-h1--dark">
                Built to ship fast. Engineered to bring in leads.
              </h1>
              <p className="pm-lead pm-lead--dark" style={{ marginTop: 20 }}>
                Custom Next.js websites, CRM pipelines, and WhatsApp automation for service businesses, clinics, law firms, D2C brands, and early-stage startups.
              </p>

              <div className="pm-hero__actions">
                <Link href="/contact" className="pm-btn pm-btn--accent">
                  <span>Book a 20-min call</span>
                  <span className="pm-btn__arrow" aria-hidden="true">→</span>
                </Link>
                <Link href="/works" className="pm-btn pm-btn--outline-dark">
                  <span>See selected work</span>
                  <span className="pm-btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="pm-hero__meta">
                <span>2–4 week launch</span>
                <span>Direct founder delivery</span>
                <span>Full code ownership</span>
              </div>
            </div>

            <HeroConsole />
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY / TRUST STRIP (Warm Stone #EBEAE4) */}
      <section className="pm-band pm-band--alt pm-band--tight" aria-label="Studio standards">
        <div className="pm-container">
          <div className="pm-metrics-row">
            <div className="pm-metric-cell">
              <p className="pm-metric-cell__val">2–4 Weeks</p>
              <p className="pm-metric-cell__label">Typical launch sprint</p>
            </div>
            <div className="pm-metric-cell">
              <p className="pm-metric-cell__val">100%</p>
              <p className="pm-metric-cell__label">Code &amp; Figma ownership</p>
            </div>
            <div className="pm-metric-cell">
              <p className="pm-metric-cell__val">1 Day</p>
              <p className="pm-metric-cell__label">Inquiry reply SLA</p>
            </div>
            <div className="pm-metric-cell">
              <p className="pm-metric-cell__val">Delhi NCR</p>
              <p className="pm-metric-cell__label">Serving IN · ME · EU · NA</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DRUVA-INSPIRED INTERACTIVE TABBED CAPABILITY SHOWCASE (#F4F3EE) */}
      <section id="capabilities" className="pm-band">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">The PixelMutiny Stack</p>
            <h2 className="pm-h2" style={{ maxWidth: '22ch' }}>
              One partner from first launch to monthly growth.
            </h2>
          </div>

          <WorkloadShowcase />
        </div>
      </section>

      {/* 4. WHY ONE STUDIO + DARK 5-STEP ARCHITECTURE FLOW (#FAF9F6 -> #0B0B0C) */}
      <section className="pm-band pm-band--surface">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">Studio Architecture</p>
            <h2 className="pm-h2">Why teams run web and lead systems under one roof.</h2>
          </div>

          <div className="pm-grid-3" style={{ marginBottom: 48 }}>
            {STUDIO_PILLARS.map((pillar) => (
              <article key={pillar.num} className="pm-card">
                <div>
                  <span className="pm-card__index">{pillar.num}</span>
                  <h3 className="pm-h3" style={{ marginBottom: 12 }}>
                    {pillar.title}
                  </h3>
                  <p className="pm-body">{pillar.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Full-width dark delivery flow block */}
          <div
            id="process"
            style={{
              backgroundColor: 'var(--pm-dark)',
              color: 'var(--pm-dark-ink)',
              borderRadius: 'var(--pm-radius-lg)',
              padding: '32px 24px',
              border: '1px solid var(--pm-dark-line)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
              <div>
                <p className="pm-eyebrow pm-eyebrow--dark" style={{ marginBottom: 8 }}>
                  Delivery Process
                </p>
                <h3 className="pm-h3 pm-h3--dark">Five steps from brief to live site.</h3>
              </div>
              <Link href="/services#sprints" className="pm-link-arrow pm-link-arrow--dark">
                <span>View sprint scope</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="pm-flow-grid">
              {DELIVERY_FLOW.map((step) => (
                <div key={step.num} className="pm-flow-step">
                  <span className="pm-flow-step__num">{step.num}</span>
                  <h4 className="pm-flow-step__title">{step.title}</h4>
                  <ul className="pm-flow-step__list">
                    {step.items.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CASE STUDY SPOTLIGHT + 3-CARD GRID (Druva Customer Story Pattern on #EBEAE4) */}
      <section className="pm-band pm-band--alt">
        <div className="pm-container">
          <div className="pm-section-head pm-section-head--split">
            <div>
              <p className="pm-eyebrow">Selected Work</p>
              <h2 className="pm-h2">Client builds and architecture studies.</h2>
            </div>
            <Link href="/works" className="pm-link-arrow">
              <span>Explore all 8 projects</span>
              <span className="pm-btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Dark Featured Spotlight Card */}
          <article className="pm-spotlight">
            <div>
              <div className="pm-tags" style={{ marginBottom: 16 }}>
                <span className="pm-tag pm-tag--dark-accent">Featured Build</span>
                <span className="pm-tag pm-tag--dark">{spotlight.year}</span>
              </div>
              <h3 className="pm-h2 pm-h2--dark" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', marginBottom: 14 }}>
                {spotlight.name}
              </h3>
              <p className="pm-body pm-body--dark" style={{ marginBottom: 20 }}>
                {spotlight.summary}
              </p>
              <p className="pm-mono" style={{ color: 'var(--pm-dark-soft)', marginBottom: 26 }}>
                {spotlight.stack}
              </p>
              <Link href={`/works/${spotlight.slug}`} className="pm-btn pm-btn--accent pm-btn--sm">
                <span>Read case study</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="pm-spotlight__media">
              <Image
                src={spotlight.image}
                alt={`${spotlight.name} interface preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>
          </article>

          {/* 3 Secondary Project Cards */}
          <div className="pm-grid-3">
            {secondaryProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/works/${project.slug}`}
                className="pm-project-card"
                aria-label={`View ${project.name} case study`}
              >
                <div className="pm-project-card__media">
                  <Image
                    src={project.image}
                    alt={`${project.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>
                <div className="pm-project-card__body">
                  <div className="pm-tags">
                    <span className="pm-tag">Client Project</span>
                    <span className="pm-tag">{project.year}</span>
                  </div>
                  <h3 className="pm-h3">{project.name}</h3>
                  <p className="pm-body">{project.summary}</p>
                  <div className="pm-project-card__foot">
                    <span>{project.tags[0]}</span>
                    <span>View project →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TWO CLEAR ENGAGEMENT MODELS (#F4F3EE) */}
      <section className="pm-band">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">Pricing &amp; Engagement</p>
            <h2 className="pm-h2">Start with a sprint. Scale on a monthly plan.</h2>
          </div>

          <div className="pm-grid-2">
            <article className="pm-card">
              <div>
                <div className="pm-tags" style={{ marginBottom: 16 }}>
                  <span className="pm-tag">One-Time Build</span>
                </div>
                <h3 className="pm-h3" style={{ marginBottom: 10 }}>Launch Sprints</h3>
                <p className="pm-body" style={{ marginBottom: 22 }}>
                  For businesses that need a fast Next.js website and connected lead pipeline live in 2–4 weeks.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                  {GATEWAY_SPRINTS.map((sprint) => (
                    <div key={sprint.id} className="pm-price-line">
                      <div>
                        <div className="pm-price-line__name">{sprint.name}</div>
                        <div className="pm-price-line__sub">{sprint.timeline}</div>
                      </div>
                      <span className="pm-price-line__val">
                        {formatPrice(sprint.priceINR, 'INR')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/services#sprints" className="pm-btn pm-btn--outline pm-btn--full">
                <span>View sprint details</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
            </article>

            <article className="pm-card pm-card--accent-top">
              <div>
                <div className="pm-tags" style={{ marginBottom: 16 }}>
                  <span className="pm-tag pm-tag--accent">Recurring Growth</span>
                </div>
                <h3 className="pm-h3" style={{ marginBottom: 10 }}>Monthly Partner</h3>
                <p className="pm-body" style={{ marginBottom: 22 }}>
                  Ongoing maintenance, new landing pages, automation upkeep, and conversion updates without hiring in-house.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                  {MONTHLY_RETAINER_PLANS.map((plan) => (
                    <div key={plan.id} className="pm-price-line">
                      <div>
                        <div className="pm-price-line__name">{plan.name}</div>
                        <div className="pm-price-line__sub">{plan.targetClient}</div>
                      </div>
                      <span className="pm-price-line__val">
                        {formatPrice(plan.priceINR, 'INR')}/mo
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/services#retainers" className="pm-btn pm-btn--ink pm-btn--full">
                <span>Compare monthly plans</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 7. FOUNDER NOTE (#FAF9F6) */}
      <section className="pm-band pm-band--surface pm-band--flush">
        <div className="pm-container">
          <div className="pm-founder">
            <div className="pm-founder__photo">
              <span>TODO(real): founder photo of Sumit</span>
            </div>
            <div>
              <p className="pm-eyebrow">Direct Studio Leadership</p>
              <h2 className="pm-h3" style={{ marginBottom: 12 }}>
                {AGENCY_INFO.founderName}, Founder — PixelMutiny DigiMedia
              </h2>
              <p className="pm-body" style={{ marginBottom: 22, maxWidth: '60ch' }}>
                I design and build every project myself. You talk to me directly, not an account manager. Every site is structured around clear messaging, fast load times, and making it easy for buyers to contact you.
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

      {/* 8. SPLIT DARK CTA BANNER (Druva "Ready to see it in action?" Band) */}
      <section className="pm-cta-band">
        <div className="pm-container">
          <div className="pm-cta-split">
            <div style={{ maxWidth: 640 }}>
              <h2 className="pm-h2 pm-h2--dark" style={{ marginBottom: 12 }}>
                Ready to replace a slow website with a system built for enquiries?
              </h2>
              <p className="pm-lead pm-lead--dark">
                20-minute strategy call. We reply within 1 business day.
              </p>
            </div>
            <div className="pm-cta-actions">
              <Link href="/contact" className="pm-btn pm-btn--accent">
                <span>Book a 20-min call</span>
                <span className="pm-btn__arrow" aria-hidden="true">→</span>
              </Link>
              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn pm-btn--outline-dark"
              >
                Message on WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
