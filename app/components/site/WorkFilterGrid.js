'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const TABS = [
  { id: 'all', label: 'All (08)' },
  { id: 'clients', label: 'Client Projects (04)' },
  { id: 'concepts', label: 'Concept Studies (04)' },
  { id: 'websites', label: 'Websites' },
  { id: 'saas', label: 'SaaS' },
];

export default function WorkFilterGrid({ projects }) {
  const [active, setActive] = useState('all');

  const filtered = projects.filter((p) => {
    if (active === 'all') return true;
    if (active === 'clients') return !p.isConcept;
    if (active === 'concepts') return p.isConcept;
    return p.filters?.includes(active);
  });

  return (
    <div>
      <div className="pm-filter-tabs" role="tablist" aria-label="Filter projects">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={`pm-filter-tab ${active === tab.id ? 'is-active' : ''}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pm-grid-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/works/${project.slug}`}
            className="pm-project-card"
            aria-label={`${project.name} — ${project.isConcept ? 'Concept project' : 'Case study'}`}
          >
            <div className="pm-project-card__media">
              <Image
                src={project.image}
                alt={`${project.name} interface preview`}
                fill
                sizes="(max-width: 768px) 100vw, 620px"
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>

            <div className="pm-project-card__body">
              <div className="pm-tags">
                <span className={`pm-tag ${project.isConcept ? 'pm-tag--accent' : ''}`}>
                  {project.isConcept ? 'Concept Project' : 'Client Project'}
                </span>
                {project.tags.map((t) => (
                  <span key={t} className="pm-tag">
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <h2 className="pm-h3">{project.name}</h2>
                <span className="pm-mono" style={{ color: 'var(--pm-ink-soft)', flexShrink: 0 }}>
                  {project.year}
                </span>
              </div>

              <p className="pm-body">{project.summary}</p>

              <div className="pm-project-card__foot">
                <span>{project.stack}</span>
                <span>{project.isConcept ? 'Inspect →' : 'Case study →'}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
