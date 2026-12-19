import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Globe, MessageCircle, Sparkles } from 'lucide-react';
import { AGENCY_INFO } from '../data/pricing';
import { PROJECTS } from './data/projects';

const TECH_STACK = [
  'Next.js',
  'React',
  'Tailwind CSS',
  'Supabase',
  'Vercel',
  'Razorpay',
  'Stripe',
];

const CASE_STUDIES = [
  {
    num: '01',
    slug: 'avenor',
    client: 'Avenor Logistics',
    category: 'UI/UX & Web System',
    metric: '+185%',
    metricLabel: 'Fulfillment Velocity',
    summary:
      'Re-architecting enterprise logistics workflows into a fast, modular web platform built for operational speed.',
    image: '/projects/avenor.png',
    alt: 'Avenor Logistics enterprise fulfillment platform interface',
  },
  {
    num: '02',
    slug: 'flow-task',
    client: 'FlowTask',
    category: 'SaaS Platform',
    metric: '+210%',
    metricLabel: 'Sprint Velocity',
    summary:
      'Redesigning product onboarding and workspace navigation to reduce user friction and accelerate team adoption.',
    image: '/projects/flow-task.jpg',
    alt: 'FlowTask SaaS sprint management platform',
  },
  {
    num: '03',
    slug: 'veyra-legal',
    client: 'Veyra Legal',
    category: 'Conversion Website',
    metric: '+320%',
    metricLabel: 'Inquiry Volume',
    summary:
      'Replacing a dated corporate brochure with an authoritative, high-speed Next.js site engineered for executive leads.',
    image: '/projects/veyra-legal.png',
    alt: 'Veyra Legal corporate advisory flagship website',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Conversion audit, offer clarity, and target revenue goals.',
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'Sitemap, messaging hierarchy, and lead-capture architecture.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'High-speed Next.js frontend, CMS, and responsive UI engineering.',
  },
  {
    num: '04',
    title: 'Automate',
    desc: 'CRM, WhatsApp, booking flows, and analytics wired end-to-end.',
  },
  {
    num: '05',
    title: 'Grow',
    desc: 'Monthly retainer updates, landing page tests, and conversion reporting.',
  },
];

const TESTIMONIAL_SPECS = [
  { slug: 'avenor', metric: '+185% Fulfillment Velocity' },
  { slug: 'flow-task', metric: '+210% Sprint Velocity' },
  { slug: 'morrow-house', metric: '+275% AOV & Revenue' },
];

export default function HomePage() {
  const testimonials = TESTIMONIAL_SPECS.map(({ slug, metric }) => {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project?.testimonial) return null;
    return {
      metric,
      quote: project.testimonial.quote,
      author: project.testimonial.author,
      role: project.testimonial.role,
      company: project.testimonial.company,
    };
  }).filter(Boolean);

  return (
    <>
      {/* SECTION 1: FULL-BLEED OBSIDIAN DARK HERO */}
      <section className="pm-hero">
        <div className="pm-glow-gold pm-glow-hero" aria-hidden="true" />
        <div className="pm-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="pm-hero__content">
            <div className="pm-trust-pill">
              <span className="pm-trust-pill__dot" aria-hidden="true" />
              <span>Next.js &amp; Vercel Engineering Studio • Delhi NCR &amp; Global</span>
            </div>

            <h1 className="pm-h1 pm-h1--dark">
              The web &amp; growth partner for ambitious modern teams.
            </h1>

            <p className="pm-lead pm-lead--dark" style={{ marginTop: 22, maxWidth: 660 }}>
              Strategy, high-speed Next.js engineering, and monthly lead-system optimization—built to convert at the speed of the AI era.
            </p>

            <div className="pm-hero__actions">
              <Link href="/contact" className="pm-btn pm-btn--white pm-btn--lg">
                Talk to an Expert
              </Link>
              <Link href="/services#retainers" className="pm-btn pm-btn--glass pm-btn--lg">
                View Monthly Plans
              </Link>
            </div>

            {/* Signature "Latest Launch" Floating Glass Pill */}
            <Link href="/works/avenor" className="pm-latest-pill">
              <span className="pm-latest-pill__thumb">
                <Image
                  src="/projects/avenor.png"
                  alt="Avenor Logistics thumbnail"
                  fill
                  sizes="44px"
                  style={{ objectFit: 'cover', objectPosition: 'top center' }}
                />
              </span>
              <span>
                <strong style={{ color: '#FFFFFF' }}>Latest Launch:</strong> Avenor Logistics —{' '}
                <span className="pm-latest-pill__metric">+185% Fulfillment Velocity</span>
              </span>
              <span className="pm-latest-pill__cta">
                <span>Explore Case Study</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Wide Lower Hero Showcase Frame */}
          <div className="pm-hero-stage">
            <div className="pm-hero-stage__inner">
              <Image
                src="/projects/veyra-legal.png"
                alt="Veyra Legal flagship Next.js website built by PixelMutiny"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1220px"
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
              <div className="pm-hero-stage__chip">
                <span className="pm-trust-pill__dot" aria-hidden="true" />
                <span>+320% Inquiry Volume</span>
                <span style={{ color: '#A1A1AA', fontWeight: 500 }}>• Veyra Legal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TECH & CREDIBILITY STRIP */}
      <section className="pm-tech-strip" aria-label="Infrastructure stack">
        <div className="pm-container pm-tech-strip__inner">
          <span className="pm-tech-strip__label">Engineered with Modern Infrastructure</span>
          <div className="pm-tech-strip__logos">
            {TECH_STACK.map((name) => (
              <span key={name} className="pm-tech-strip__item">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: "TWO CLEAR OFFERS" — Crisp White Section + 2 Luxury Dark Cards */}
      <section className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow pm-eyebrow--dark-ink">A Full-Service Digital Studio</p>
            <h2 className="pm-h2" style={{ maxWidth: 820 }}>
              Two clear offers. One to build your site. One to scale it every month.
            </h2>
          </div>

          <div className="pm-grid-2">
            {/* Card 1 — Launch Sprints (Build) */}
            <article className="pm-offer-card">
              <div className="pm-offer-card__visual">
                <div className="pm-offer-card__frame">
                  <Image
                    src="/projects/avenor.png"
                    alt="Conversion website build preview"
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>
              </div>

              <div className="pm-offer-card__body">
                <div>
                  <div className="pm-badge-row" style={{ marginBottom: 16 }}>
                    <span className="pm-badge pm-badge--dark-glass">Offer 01 • Build</span>
                  </div>
                  <h3 className="pm-h3 pm-h3--dark">Conversion Websites &amp; Lead Systems</h3>
                  <p className="pm-body pm-body--dark" style={{ marginTop: 12 }}>
                    From strategy and UX to Next.js engineering and CRM automation—your all-in-one sprint to launch a high-converting web presence in 2 to 4 weeks.
                  </p>
                </div>

                <div>
                  <div className="pm-offer-card__price">
                    Starting at ₹49,999 <span style={{ color: '#A1A1AA', fontWeight: 500 }}>(one-time)</span>
                  </div>
                  <div style={{ marginTop: 20 }}>
                    <Link href="/services#sprints" className="pm-btn pm-btn--glass pm-btn--full">
                      <span>Explore Launch Sprints</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2 — Monthly Growth Retainers (Scale) */}
            <article className="pm-offer-card pm-offer-card--gold">
              <div className="pm-offer-card__visual">
                <div className="pm-offer-card__frame">
                  <Image
                    src="/projects/flow-task.jpg"
                    alt="Monthly growth and conversion dashboard preview"
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>
              </div>

              <div className="pm-offer-card__body">
                <div>
                  <div className="pm-badge-row" style={{ marginBottom: 16 }}>
                    <span className="pm-badge pm-badge--gold-solid">Monthly Cashflow Partner</span>
                    <span className="pm-badge pm-badge--gold">Offer 02 • Scale</span>
                  </div>
                  <h3 className="pm-h3 pm-h3--dark">Growth, Care &amp; Web Partner</h3>
                  <p className="pm-body pm-body--dark" style={{ marginTop: 12 }}>
                    Our team becomes an extension of yours—handling ongoing landing pages, CRO experiments, CRM/WhatsApp automation, and fast engineering iterations every month.
                  </p>
                </div>

                <div>
                  <div className="pm-offer-card__price">
                    From ₹14,999 to ₹74,999 <span style={{ color: '#A1A1AA', fontWeight: 500 }}>/ month</span>
                  </div>
                  <div style={{ marginTop: 20 }}>
                    <Link href="/services#retainers" className="pm-btn pm-btn--white pm-btn--full">
                      <span>Explore Monthly Plans</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUTCOME-DRIVEN CASE STUDIES (#F7F7F9) */}
      <section className="pm-section pm-section--light">
        <div className="pm-container">
          <div className="pm-section-head pm-section-head--split">
            <div>
              <p className="pm-eyebrow">Selected Work</p>
              <h2 className="pm-h2">Every project is measured by its results.</h2>
            </div>
            <Link href="/works" className="pm-btn pm-btn--outline">
              <span>View all case studies</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="pm-case-list">
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.slug}
                href={`/works/${study.slug}`}
                className="pm-case-row"
                aria-label={`Read ${study.client} case study`}
              >
                <div className="pm-case-row__meta">
                  <div className="pm-badge-row">
                    <span className="pm-badge pm-badge--light-ink">Client Project</span>
                    <span className="pm-badge pm-badge--light-muted">{study.category}</span>
                  </div>

                  <h3 className="pm-h3">
                    {study.num} • {study.client}
                  </h3>

                  <div className="pm-case-row__kpi">
                    <span className="pm-case-row__kpi-value">{study.metric}</span>
                    <span className="pm-case-row__kpi-label">{study.metricLabel}</span>
                  </div>

                  <p className="pm-body">{study.summary}</p>

                  <span className="pm-case-row__link">
                    <span>Read Case Study</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>

                <div className="pm-case-row__visual">
                  <Image
                    src={study.image}
                    alt={study.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="pm-work-card__img"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: MID-PAGE CONVERSION INTERRUPT (DARK #07070A) */}
      <section className="pm-section pm-section--dark">
        <div className="pm-glow-gold pm-glow-banner" aria-hidden="true" />
        <div className="pm-container">
          <div className="pm-interrupt">
            <h2 className="pm-h2 pm-h2--dark">
              Your business is evolving. Does your website still reflect your level?
            </h2>
            <div className="pm-hero__actions" style={{ marginTop: 4 }}>
              <Link href="/contact" className="pm-btn pm-btn--white pm-btn--lg">
                Talk to an Expert
              </Link>
              <Link href="/works" className="pm-btn pm-btn--glass pm-btn--lg">
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW WE DELIVER (5-STEP HORIZONTAL RAIL ON #FFFFFF) */}
      <section id="process" className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">Our Process</p>
            <h2 className="pm-h2">From brief to recurring growth.</h2>
          </div>

          <div className="pm-grid-5">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="pm-step-card">
                <span className="pm-step-card__num">{step.num}</span>
                <h3 className="pm-step-card__title">{step.title}</h3>
                <p className="pm-step-card__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: EDITORIAL AGENCY IDENTITY BENTO (#F7F7F9) */}
      <section className="pm-section pm-section--light">
        <div className="pm-container">
          <div className="pm-grid-2">
            {/* Bento 1 — Delhi NCR / Global */}
            <article className="pm-bento-card">
              <div className="pm-bento-card__visual">
                <div className="pm-dot-map">
                  <div className="pm-hub-pills">
                    <span className="pm-hub-pill pm-hub-pill--hq">
                      <Globe size={13} aria-hidden="true" />
                      <span>Delhi NCR (HQ)</span>
                    </span>
                    <span className="pm-hub-pill">Middle East</span>
                    <span className="pm-hub-pill">Europe</span>
                    <span className="pm-hub-pill">North America</span>
                  </div>
                </div>
              </div>
              <div className="pm-bento-card__body">
                <h3 className="pm-h3">Based in Delhi NCR. Operating globally.</h3>
                <p className="pm-body">
                  Headquartered in Delhi NCR, we partner with ambitious startups and service businesses across India, the Middle East, Europe, and North America.
                </p>
                <Link href="/about" className="pm-bento-card__link">
                  <span>More about PixelMutiny</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Bento 2 — Human craft. AI acceleration. */}
            <article className="pm-bento-card">
              <div className="pm-bento-card__visual">
                <div className="pm-dot-map">
                  <div className="pm-workflow-nodes">
                    <span className="pm-workflow-node">Audit</span>
                    <span style={{ color: '#A1A1AA' }} aria-hidden="true">→</span>
                    <span className="pm-workflow-node pm-workflow-node--accent">
                      <Sparkles size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} aria-hidden="true" />
                      AI Workflows
                    </span>
                    <span style={{ color: '#A1A1AA' }} aria-hidden="true">→</span>
                    <span className="pm-workflow-node">Qualified Leads</span>
                  </div>
                </div>
              </div>
              <div className="pm-bento-card__body">
                <h3 className="pm-h3">Human craft. AI acceleration.</h3>
                <p className="pm-body">
                  We don&apos;t add AI gimmicks for show. We use AI where it creates real leverage—faster research, sharper lead automation, and tighter sprint turnaround—backed by senior human design and engineering.
                </p>
                <Link href="/services" className="pm-bento-card__link">
                  <span>See how we work</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 8: CLIENT FEEDBACK & FOUNDER AUTHORITY (#FFFFFF) */}
      <section className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">Client Feedback</p>
            <h2 className="pm-h2">The PixelMutiny experience, told by our clients.</h2>
          </div>

          <div className="pm-grid-3">
            {testimonials.map((t) => (
              <article key={t.company} className="pm-testimonial">
                <div>
                  <span className="pm-badge pm-badge--light-gold" style={{ marginBottom: 18 }}>
                    {t.metric}
                  </span>
                  <p className="pm-testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div style={{ borderTop: '1px solid #E4E4E7', paddingTop: 16 }}>
                  <p className="pm-testimonial__author">{t.author}</p>
                  <p className="pm-testimonial__role">
                    {t.role} @ {t.company}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Founder Strip */}
          <div className="pm-founder-strip">
            <div className="pm-founder-strip__left">
              <div className="pm-founder-strip__avatar" aria-hidden="true">
                S
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#09090B', margin: 0 }}>
                  {AGENCY_INFO.founderName}, {AGENCY_INFO.founderRole}
                </h3>
                <p className="pm-body" style={{ fontSize: 14, marginTop: 4, maxWidth: 620 }}>
                  Hands-on leadership across every launch sprint and monthly retainer—direct strategy calls, fast iteration loops, and zero agency bureaucracy.
                </p>
              </div>
            </div>
            <a
              href={AGENCY_INFO.founderLinkedIn}
              target="_blank"
              rel="noreferrer"
              className="pm-btn pm-btn--outline pm-btn--sm"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34M7.86 18.5V10.13H5.07V18.5h2.79z" />
              </svg>
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL DARK CTA BANNER (#07070A) */}
      <section className="pm-section pm-section--dark pm-section--no-border">
        <div className="pm-gold-ribbon" style={{ position: 'absolute', top: 0, left: 0 }} aria-hidden="true" />
        <div className="pm-glow-gold pm-glow-banner" aria-hidden="true" />
        <div className="pm-container">
          <div className="pm-interrupt">
            <h2 className="pm-h2 pm-h2--dark">
              The best web projects start with a conversation.
            </h2>
            <p className="pm-lead pm-lead--dark" style={{ maxWidth: 620 }}>
              Book a free 20-minute strategy call. We&apos;ll audit your current site, pinpoint your biggest conversion leaks, and map the right sprint or monthly retainer.
            </p>
            <div className="pm-hero__actions" style={{ marginTop: 4 }}>
              <Link href="/contact" className="pm-btn pm-btn--white pm-btn--lg">
                <span>Book a Strategy Call</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="pm-btn pm-btn--glass pm-btn--lg"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
