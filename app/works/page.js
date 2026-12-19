'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

const FILTER_TABS = [
  { id: 'all', label: 'All Work (08)' },
  { id: 'clients', label: 'Client Projects (04)' },
  { id: 'concepts', label: 'Concept Labs (04)' },
];

const CATEGORY_LABELS = {
  avenor: 'UI/UX & Web System',
  'flow-task': 'SaaS Platform',
  'veyra-legal': 'Conversion Website',
  'morrow-house': 'Home Fragrance & Ceramics E-Commerce',
  'veloce-ai': 'Autonomous Workflow UI',
  'krono-pay': 'Fintech Landing & 3D Concept',
  'maison-aura': '3D Spatial Web Experience',
  'axon-robotics': 'Robotics Flagship Concept',
};

function ProjectCard({ project }) {
  const isConcept = Boolean(project.isConcept);
  const categoryLabel = CATEGORY_LABELS[project.slug] || project.category;

  return (
    <Link
      href={`/works/${project.slug}`}
      className="pm-work-card"
      aria-label={`View ${project.client} ${isConcept ? 'concept lab' : 'client case study'}`}
    >
      <div className="pm-work-card__media">
        <Image
          src={project.coverImg || project.heroImg}
          alt={`${project.client} — ${categoryLabel}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          className="pm-work-card__img"
        />
      </div>
      <div className="pm-work-card__body">
        <div className="pm-badge-row">
          <span className={`pm-badge ${isConcept ? 'pm-badge--light-muted' : 'pm-badge--light-ink'}`}>
            {isConcept ? 'Concept Lab' : 'Client Project'}
          </span>
          <span className="pm-badge pm-badge--light-muted">{project.category}</span>
        </div>

        <h3 className="pm-work-card__title">{project.client}</h3>

        <p className="pm-work-card__desc">{categoryLabel}</p>

        <div className="pm-work-card__footer">
          <span>{isConcept ? 'Inspect Concept' : 'Read Case Study'}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export default function WorksPage() {
  const [activeTab, setActiveTab] = useState('all');

  const clientProjects = PROJECTS.filter((p) => !p.isConcept);
  const conceptLabs = PROJECTS.filter((p) => p.isConcept);

  return (
    <>
      <section className="pm-subpage-hero-dark">
        <div className="pm-glow-gold pm-glow-hero" aria-hidden="true" />
        <div className="pm-container" style={{ position: 'relative', zIndex: 2 }}>
          <p className="pm-eyebrow pm-eyebrow--gold">Selected Work</p>
          <h1 className="pm-h1 pm-h1--dark pm-h1--subpage" style={{ maxWidth: 740 }}>
            Client builds and studio concept labs.
          </h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 16, maxWidth: 640 }}>
            We clearly separate production client deliveries from internal R&amp;D concept explorations—so every result you see is transparent.
          </p>

          <div style={{ marginTop: 32 }}>
            <div className="pm-tabs" role="tablist" aria-label="Filter projects">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pm-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {(activeTab === 'all' || activeTab === 'clients') && (
        <section className="pm-section pm-section--white">
          <div className="pm-container">
            <div className="pm-section-head">
              <p className="pm-eyebrow pm-eyebrow--dark-ink">
                Client Projects ({String(clientProjects.length).padStart(2, '0')})
              </p>
              <h2 className="pm-h2">Production builds delivered for clients.</h2>
            </div>

            <div className="pm-grid-2">
              {clientProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeTab === 'all' || activeTab === 'concepts') && (
        <section className="pm-section pm-section--light pm-section--no-border">
          <div className="pm-container">
            <div className="pm-section-head">
              <p className="pm-eyebrow">
                Concept Labs ({String(conceptLabs.length).padStart(2, '0')})
              </p>
              <h2 className="pm-h2">Internal R&amp;D &amp; visual explorations.</h2>
            </div>

            <div className="pm-grid-2">
              {conceptLabs.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
