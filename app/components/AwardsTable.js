'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const CLIENT_PROJECTS = [
  {
    year: '2026',
    name: 'Avenor Logistics',
    slug: 'avenor',
    scope: 'Enterprise Operations Cockpit & Inventory Data Grid',
    discipline: 'UI/UX & Web System',
    tag: 'Client Project',
  },
  {
    year: '2026',
    name: 'FlowTask',
    slug: 'flow-task',
    scope: 'Kanban Workspace & Sprint Telemetry Platform',
    discipline: 'SaaS Platform',
    tag: 'Client Project',
  },
  {
    year: '2026',
    name: 'Veyra Legal',
    slug: 'veyra-legal',
    scope: 'Corporate Advisory Website & Practice Dossier Portal',
    discipline: 'Conversion Website',
    tag: 'Client Project',
  },
  {
    year: '2026',
    name: 'Morrow House',
    slug: 'morrow-house',
    scope: 'Home Fragrance & Ceramics E-Commerce Storefront',
    discipline: 'E-Commerce',
    tag: 'Client Project',
  },
];

const CONCEPT_LABS = [
  {
    year: '2025',
    name: 'Veloce AI',
    slug: 'veloce-ai',
    scope: 'Autonomous Workflow UI & Component Library Exploration',
    discipline: 'UI/UX Concept',
    tag: 'Concept Lab',
  },
  {
    year: '2025',
    name: 'Krono Pay',
    slug: 'krono-pay',
    scope: 'Fintech Landing Page & 3D Card Showcase Exploration',
    discipline: 'Landing & 3D Concept',
    tag: 'Concept Lab',
  },
  {
    year: '2025',
    name: 'Maison Aura',
    slug: 'maison-aura',
    scope: '3D Spatial Web Experience Exploration',
    discipline: 'Spatial Web Concept',
    tag: 'Concept Lab',
  },
  {
    year: '2026',
    name: 'Axon Robotics',
    slug: 'axon-robotics',
    scope: 'Humanoid Robotics Flagship & 3D Key Visuals Concept',
    discipline: 'Brand & 3D Concept',
    tag: 'Concept Lab',
  },
];

function ArchiveTable({ title, rows, isConcept }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h3 className="pm-h3" style={{ marginBottom: 16 }}>
        {title}
      </h3>
      <div
        style={{
          width: '100%',
          overflowX: 'auto',
          border: '1px solid #E2E8F0',
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640, textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569' }}>
              <th style={{ padding: '12px 16px', width: 72 }}>Year</th>
              <th style={{ padding: '12px 16px', width: 180 }}>Project</th>
              <th style={{ padding: '12px 16px' }}>Scope / Deliverable</th>
              <th style={{ padding: '12px 16px', width: 170 }}>Discipline</th>
              <th style={{ padding: '12px 16px', width: 150, textAlign: 'right' }}>Type</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr
                key={item.slug}
                style={{ borderBottom: '1px solid #F1F5F9', fontSize: 14, color: '#0F172A' }}
              >
                <td style={{ padding: '16px', color: '#64748B', fontWeight: 500 }}>{item.year}</td>
                <td style={{ padding: '16px', fontWeight: 700 }}>
                  <Link
                    href={`/works/${item.slug}`}
                    style={{ color: '#0F172A', textDecoration: 'none' }}
                    aria-label={`Open ${item.name} ${isConcept ? 'concept' : 'case study'}`}
                  >
                    {item.name}
                  </Link>
                </td>
                <td style={{ padding: '16px', color: '#475569' }}>{item.scope}</td>
                <td style={{ padding: '16px', color: '#475569', fontSize: 13 }}>{item.discipline}</td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                  <Link
                    href={`/works/${item.slug}`}
                    className={`pm-badge ${isConcept ? 'pm-badge--light-muted' : 'pm-badge--light-ink'}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <span>{item.tag}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AwardsTable() {
  return (
    <div style={{ width: '100%' }}>
      <div className="pm-section-head">
        <p className="pm-eyebrow">PROJECT ARCHIVE</p>
        <h2 className="pm-h2">Client projects separated from concept labs.</h2>
        <p className="pm-body" style={{ maxWidth: 620 }}>
          We distinguish real client builds from internal R&amp;D concept explorations for full transparency.
        </p>
      </div>

      <ArchiveTable title="Client Projects (04)" rows={CLIENT_PROJECTS} isConcept={false} />
      <ArchiveTable title="Concept Labs (04)" rows={CONCEPT_LABS} isConcept={true} />
    </div>
  );
}
