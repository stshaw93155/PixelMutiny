'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const CONSOLE_VIEWS = [
  {
    id: 'avenor',
    tab: '01 Web Platform',
    url: 'avenor-logistics / operations',
    src: '/projects/avenor.png',
    alt: 'Avenor Logistics operations platform interface',
    label: 'Avenor Logistics',
    stack: 'Next.js · TypeScript',
    href: '/works/avenor',
  },
  {
    id: 'flow-task',
    tab: '02 SaaS App',
    url: 'flowtask / sprint-board',
    src: '/projects/flow-task.jpg',
    alt: 'FlowTask sprint management workspace',
    label: 'FlowTask',
    stack: 'Next.js · React',
    href: '/works/flow-task',
  },
  {
    id: 'veyra-legal',
    tab: '03 Corporate Site',
    url: 'veyra-legal / advisory',
    src: '/projects/veyra-legal.png',
    alt: 'Veyra Legal corporate advisory website',
    label: 'Veyra Legal',
    stack: 'Next.js · Tailwind CSS',
    href: '/works/veyra-legal',
  },
];

export default function HeroConsole() {
  const [activeId, setActiveId] = useState(CONSOLE_VIEWS[0].id);
  const current = CONSOLE_VIEWS.find((v) => v.id === activeId) || CONSOLE_VIEWS[0];

  return (
    <div className="pm-console">
      <div className="pm-console__top">
        <span className="pm-console__dots" aria-hidden="true">
          <span className="pm-console__dot" />
          <span className="pm-console__dot" />
          <span className="pm-console__dot" />
        </span>
        <span className="pm-mono" style={{ color: 'var(--pm-dark-soft)' }}>
          {current.url}
        </span>
        <span className="pm-tag pm-tag--dark-accent" style={{ padding: '2px 7px' }}>
          LIVE PREVIEW
        </span>
      </div>

      <div className="pm-console__tabs" role="tablist" aria-label="Featured project previews">
        {CONSOLE_VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            role="tab"
            aria-selected={activeId === view.id}
            className={`pm-console__tab ${activeId === view.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(view.id)}
          >
            {view.tab}
          </button>
        ))}
      </div>

      <div className="pm-console__viewport">
        <Image
          key={current.id}
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 600px"
          style={{ objectFit: 'cover', objectPosition: 'top center' }}
        />
      </div>

      <div className="pm-console__footer">
        <span>
          <strong style={{ color: 'var(--pm-dark-ink)' }}>{current.label}</strong> · {current.stack}
        </span>
        <Link href={current.href} className="pm-link-arrow pm-link-arrow--dark" style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
          <span>Open case study</span>
          <span className="pm-btn__arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
