import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  AGENCY_INFO,
  GATEWAY_SPRINTS,
  MONTHLY_RETAINER_PLANS,
  formatPrice,
} from '../data/pricing';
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

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Business audit, offer clarity, and target conversion goals.',
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'Sitemap, messaging wireframe, and lead-capture architecture.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'High-speed Next.js frontend, CMS, and responsive UI engineering.',
  },
  {
    num: '04',
    title: 'Automate',
    desc: 'CRM, WhatsApp, booking flows, and analytics tracking wired end-to-end.',
  },
  {
    num: '05',
    title: 'Grow',
    desc: 'Monthly retainer updates, landing page tests, and conversion reporting.',
  },
];

const SELECTED_HOME_WORK = [
  {
    num: '01',
    slug: 'avenor',
    client: 'Avenor Logistics',
    category: 'UI/UX & Web System',
    image: '/projects/avenor.png',
    alt: 'Avenor Logistics enterprise fulfillment platform interface',
    summary:
      'Streamlining enterprise fulfillment workflows with a fast, modular dashboard and web presence.',
  },
  {
    num: '02',
    slug: 'flow-task',
    client: 'FlowTask',
    category: 'SaaS Platform',
    image: '/projects/flow-task.jpg',
    alt: 'FlowTask SaaS sprint management interface',
    summary:
      'Redesigning product onboarding and sprint management UI to reduce drop-offs and boost team velocity.',
  },
  {
    num: '03',
    slug: 'veyra-legal',
    client: 'Veyra Legal',
    category: 'Conversion Website',
    image: '/projects/veyra-legal.png',
    alt: 'Veyra Legal corporate advisory website',
    summary:
      'High-trust corporate website engineered to convert executive traffic into qualified consultation inquiries.',
  },
];

const TESTIMONIAL_SLUGS = ['avenor', 'flow-task', 'morrow-house'];

export default function HomePage() {
  const testimonials = TESTIMONIAL_SLUGS.map((slug) => {
    const proj = PROJECTS.find((p) => p.slug === slug);
    return proj?.testimonial
      ? {
          quote: proj.testimonial.quote,
          author: proj.testimonial.author,
          role: proj.testimonial.role,
          company: proj.testimonial.company,
        }
      : null;
  }).filter(Boolean);

  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="pm-hero">
        <div className="pm-container">
          <div className="pm-hero__grid">
            <div>
              <p className="pm-eyebrow">
                WEB ENGINEERING • LEAD AUTOMATION • GROWTH RETAINERS
              </p>
              <h1 className="pm-h1">
                We build high-converting websites and lead systems that scale your revenue every month.
              </h1>
              <p className="pm-lead" style={{ marginTop: 22, maxWidth: 580 }}>
                From high-speed Next.js launches to ongoing conversion optimization and automation—we partner with startups and service businesses as an extension of their team.
              </p>

              <div className="pm-hero__actions">
                <Link href="/services#retainers" className="pm-btn pm-btn--primary pm-btn--lg">
                  View Monthly Plans
                </Link>
                <Link href="/contact" className="pm-btn pm-btn--outline pm-btn--lg">
                  <span>Book a Free Discovery Call</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="pm-hero__meta">
                <span className="pm-hero__meta-item">
                  <Zap size={15} color="#2563EB" aria-hidden="true" />
                  <span>12–15 day launch sprints</span>
                </span>
                <span className="pm-hero__meta-item">
                  <ShieldCheck size={15} color="#2563EB" aria-hidden="true" />
                  <span>100% code &amp; IP ownership</span>
                </span>
                <span className="pm-hero__meta-item">
                  <TrendingUp size={15} color="#2563EB" aria-hidden="true" />
                  <span>Monthly growth retainers</span>
                </span>
              </div>
            </div>

            {/* Clean Browser Mockup of Real Client Build */}
            <div className="pm-browser-frame">
              <div className="pm-browser-frame__bar">
                <div className="pm-browser-frame__dots" aria-hidden="true">
                  <span className="pm-browser-frame__dot" />
                  <span className="pm-browser-frame__dot" />
                  <span className="pm-browser-frame__dot" />
                </div>
                <span className="pm-browser-frame__url">avenor-logistics.app</span>
                <span style={{ width: 32 }} aria-hidden="true" />
              </div>
              <div className="pm-browser-frame__viewport">
                <Image
                  src="/projects/avenor.png"
                  alt="Avenor Logistics client web platform built by PixelMutiny"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="pm-work-card__img"
                />
              </div>
              <div className="pm-browser-frame__badge">
                <div>
                  <div className="pm-browser-frame__caption">Avenor Logistics</div>
                  <div className="pm-browser-frame__sub">Client Project • UI/UX &amp; Web System</div>
                </div>
                <span className="pm-badge pm-badge--success">+185% Fulfillment Velocity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST & TECH STRIP */}
      <section className="pm-tech-strip" aria-label="Technology and delivery stack">
        <div className="pm-container pm-tech-strip__inner">
          <span className="pm-tech-strip__label">Trusted Tech &amp; Delivery Stack</span>
          <div className="pm-tech-strip__logos">
            {TECH_STACK.map((item) => (
              <span key={item} className="pm-tech-strip__item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE SERVICES (2-COLUMN SPLIT) */}
      <section className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">HOW WE WORK WITH YOU</p>
            <h2 className="pm-h2">Built to launch fast. Structured to grow monthly.</h2>
          </div>

          <div className="pm-grid-2">
            {/* Card 1: One-Time Setup Sprints */}
            <div className="pm-card">
              <div>
                <div className="pm-badge-row" style={{ marginBottom: 16 }}>
                  <span className="pm-badge pm-badge--neutral">Step 01 • One-Time Launch</span>
                </div>
                <h3 className="pm-h3">One-Time Setup Sprints</h3>
                <p className="pm-body" style={{ marginTop: 10 }}>
                  For businesses that need a sharper web presence and working lead pipeline live in weeks.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
                  {GATEWAY_SPRINTS.map((sprint) => (
                    <div key={sprint.id} className="pm-feature-line">
                      <div>
                        <div className="pm-feature-line__name">{sprint.name}</div>
                        <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                          {sprint.timeline}
                        </div>
                      </div>
                      <span className="pm-feature-line__price">
                        {formatPrice(sprint.priceINR, 'INR')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 28 }}>
                <Link href="/services#sprints" className="pm-btn pm-btn--outline pm-btn--full">
                  <span>Explore Setup Sprints</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Card 2: Monthly Growth Retainers */}
            <div className="pm-card pm-card--featured">
              <div>
                <div className="pm-badge-row" style={{ marginBottom: 16 }}>
                  <span className="pm-badge pm-badge--accent">Most Popular</span>
                  <span className="pm-badge pm-badge--soft">Step 02 • Recurring Growth</span>
                </div>
                <h3 className="pm-h3">Monthly Growth Retainers</h3>
                <p className="pm-body" style={{ marginTop: 10 }}>
                  For teams that want continuous improvements, automation upkeep, and measurable conversion growth without hiring full-time.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
                  {MONTHLY_RETAINER_PLANS.map((plan) => (
                    <div key={plan.id} className="pm-feature-line">
                      <div>
                        <div className="pm-feature-line__name">{plan.name}</div>
                        <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                          {plan.targetClient}
                        </div>
                      </div>
                      <span className="pm-feature-line__price">
                        {formatPrice(plan.priceINR, 'INR')}/mo
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 28 }}>
                <Link href="/services#retainers" className="pm-btn pm-btn--primary pm-btn--full">
                  <span>Compare Monthly Plans</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 5-STEP PROCESS */}
      <section id="process" className="pm-section pm-section--subtle">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">PROCESS</p>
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

      {/* SECTION 5: OUTCOME-DRIVEN WORK */}
      <section className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-section-head pm-section-head--split">
            <div>
              <p className="pm-eyebrow">SELECTED WORK</p>
              <h2 className="pm-h2">Real problems. Measurable execution.</h2>
            </div>
            <Link href="/works" className="pm-btn pm-btn--outline">
              <span>Explore All Work (08)</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="pm-grid-3">
            {SELECTED_HOME_WORK.map((work) => (
              <Link
                key={work.slug}
                href={`/works/${work.slug}`}
                className="pm-work-card"
                aria-label={`Read ${work.client} case study`}
              >
                <div className="pm-work-card__media">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="pm-work-card__img"
                  />
                </div>
                <div className="pm-work-card__body">
                  <div className="pm-badge-row">
                    <span className="pm-badge pm-badge--soft">Client Project</span>
                    <span className="pm-badge pm-badge--neutral">{work.category}</span>
                  </div>
                  <h3 className="pm-work-card__title">
                    {work.num} • {work.client}
                  </h3>
                  <p className="pm-work-card__desc">{work.summary}</p>
                  <div className="pm-work-card__footer">
                    <span>Read Case Study</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT FEEDBACK & FOUNDER NOTE */}
      <section className="pm-section pm-section--subtle">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">CLIENT FEEDBACK</p>
            <h2 className="pm-h2">Why growing teams stay with us.</h2>
          </div>

          <div className="pm-grid-3">
            {testimonials.map((t) => (
              <article key={t.company} className="pm-testimonial">
                <p className="pm-testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
                <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: 16 }}>
                  <p className="pm-testimonial__author">{t.author}</p>
                  <p className="pm-testimonial__role">
                    {t.role}, {t.company}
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
                <h3 style={{ fontSize: 17, fontWeight: 700, color: '#0F172A', margin: 0 }}>
                  {AGENCY_INFO.founderName}, {AGENCY_INFO.founderRole}
                </h3>
                <p className="pm-body" style={{ fontSize: 14, marginTop: 4, maxWidth: 600 }}>
                  Hands-on leadership across every launch sprint and monthly retainer—direct communication, fast execution, and zero account-manager layers.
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

      {/* SECTION 7: FINAL CTA BANNER */}
      <section className="pm-section pm-section--white pm-section--no-border">
        <div className="pm-container">
          <div className="pm-cta-banner">
            <p className="pm-eyebrow pm-eyebrow--dark" style={{ justifyContent: 'center' }}>
              GET STARTED
            </p>
            <h2 className="pm-h2">
              Ready to turn your website into a predictable growth engine?
            </h2>
            <p>
              Book a 20-minute call. We&apos;ll review your current site, spot your biggest conversion leaks, and map the right sprint or monthly plan—no pressure.
            </p>
            <Link href="/contact" className="pm-btn pm-btn--primary pm-btn--lg">
              <span>Book Your Free Call</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
