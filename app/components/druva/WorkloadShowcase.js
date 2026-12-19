'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const WORKLOADS = [
  {
    id: 'websites',
    label: 'Websites',
    eyebrow: 'Conversion Website Sprint · 12–15 days',
    title: 'Fast Next.js sites structured to turn visits into enquiries.',
    desc: 'Built for service businesses, clinics, law firms, and D2C brands replacing slow brochure templates.',
    items: [
      'Up to 5 custom Next.js pages',
      'Mobile-first layout & clear copy hierarchy',
      'Technical SEO & metadata setup',
      'GA4 & conversion event tracking',
    ],
    price: 'From ₹49,999 (one-time)',
    ctaLabel: 'Book website sprint',
    ctaHref: '/contact?plan=website-sprint',
    url: 'veyra-legal / advisory-site',
    src: '/projects/veyra-legal.png',
    alt: 'Veyra Legal corporate advisory website',
    captionLeft: 'Veyra Legal — Corporate Website',
    captionRight: 'Next.js · Responsive UI',
  },
  {
    id: 'leads',
    label: 'Lead Systems',
    eyebrow: 'Website + Lead System Sprint · 3–4 weeks',
    title: 'Connect your site straight to CRM, WhatsApp, and calendar.',
    desc: 'Every form fill and click routes into one organized pipeline with automatic follow-ups.',
    items: [
      'Full Conversion Website Sprint included',
      'CRM pipeline & WhatsApp lead capture',
      'Booking calendar integration',
      'Automated email follow-up sequences',
    ],
    price: 'From ₹89,999 (one-time)',
    ctaLabel: 'Book lead system sprint',
    ctaHref: '/contact?plan=lead-system-sprint',
    url: 'morrow-house / storefront-funnel',
    src: '/projects/morrow-house.jpg',
    alt: 'Morrow House e-commerce storefront',
    captionLeft: 'Morrow House — E-Commerce',
    captionRight: 'Next.js · Checkout Funnel',
  },
  {
    id: 'saas',
    label: 'SaaS & Dashboards',
    eyebrow: 'Product UI & Engineering',
    title: 'Clean product interfaces for startups shipping web apps.',
    desc: 'High-density dashboards, onboarding flows, and component systems built in React and TypeScript.',
    items: [
      'Modular Figma component architecture',
      'Responsive Next.js & TypeScript builds',
      'Keyboard-friendly data tables & views',
      'Direct iteration with your engineering team',
    ],
    price: 'Partner plan from ₹74,999 / month',
    ctaLabel: 'Explore Partner plan',
    ctaHref: '/services#retainers',
    url: 'flowtask / workspace-ui',
    src: '/projects/flow-task.jpg',
    alt: 'FlowTask SaaS sprint dashboard interface',
    captionLeft: 'FlowTask — SaaS Platform',
    captionRight: 'React · TypeScript',
  },
  {
    id: 'retainers',
    label: 'Monthly Care',
    eyebrow: 'Monthly Retainers · Ongoing',
    title: 'Keep shipping landing pages, tests, and updates every month.',
    desc: 'Predictable monthly capacity without hiring a full-time designer or frontend engineer.',
    items: [
      'Uptime, security & dependency updates',
      'Speed & technical SEO health checks',
      'New landing page or funnel test monthly',
      'CRM & WhatsApp workflow upkeep',
    ],
    price: '₹14,999 – ₹74,999 / month',
    ctaLabel: 'Compare monthly plans',
    ctaHref: '/services#retainers',
    url: 'avenor-logistics / analytics',
    src: '/projects/avenor.png',
    alt: 'Avenor Logistics platform interface',
    captionLeft: 'Avenor Logistics — Web Platform',
    captionRight: 'Ongoing Maintenance & UI',
  },
];

export default function WorkloadShowcase() {
  const [activeId, setActiveId] = useState(WORKLOADS[0].id);
  const current = WORKLOADS.find((w) => w.id === activeId) || WORKLOADS[0];

  return (
    <div>
      <div className="pm-workload-tabs" role="tablist" aria-label="Studio capabilities">
        {WORKLOADS.map((w) => (
          <button
            key={w.id}
            type="button"
            role="tab"
            aria-selected={activeId === w.id}
            className={`pm-workload-tab ${activeId === w.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(w.id)}
          >
            {w.label}
          </button>
        ))}
      </div>

      <div className="pm-workload-panel" role="tabpanel">
        <div>
          <p className="pm-eyebrow">{current.eyebrow}</p>
          <h3 className="pm-h3" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)', marginBottom: 12 }}>
            {current.title}
          </h3>
          <p className="pm-body">{current.desc}</p>

          <ul className="pm-checklist">
            {current.items.map((item) => (
              <li key={item}>
                <span className="pm-checklist__mark" aria-hidden="true">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <span className="pm-mono" style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--pm-ink)' }}>
              {current.price}
            </span>
            <Link href={current.ctaHref} className="pm-btn pm-btn--ink pm-btn--sm">
              <span>{current.ctaLabel}</span>
              <span className="pm-btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <figure className="pm-browser" style={{ margin: 0 }}>
          <div className="pm-browser__bar">
            <span className="pm-browser__dots" aria-hidden="true">
              <span className="pm-browser__dot" />
              <span className="pm-browser__dot" />
              <span className="pm-browser__dot" />
            </span>
            <span className="pm-browser__url">{current.url}</span>
          </div>
          <div className="pm-browser__img">
            <Image
              key={current.id}
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              style={{ objectFit: 'cover', objectPosition: 'top center' }}
            />
          </div>
          <figcaption className="pm-browser__caption">
            <span>{current.captionLeft}</span>
            <span>{current.captionRight}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
