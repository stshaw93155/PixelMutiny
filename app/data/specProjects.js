import { PROJECTS } from './projects.js';

const SPEC_META = {
  avenor: {
    name: 'Avenor Logistics',
    typeLine: 'Web platform · Next.js',
    summary:
      'Unified operations dashboard for order management, inventory allocation, and dispatch routing.',
    tags: ['UI/UX', 'Dashboard'],
    filters: ['saas', 'websites'],
    urlDisplay: 'avenor-project (private / TODO(real): live URL)',
    stack: 'Next.js · TypeScript · Tailwind CSS',
    lighthouse: 'TODO(real)',
    isConcept: false,
  },
  'flow-task': {
    name: 'FlowTask',
    typeLine: 'SaaS app · Next.js',
    summary:
      'Kanban workspace with sprint tracking, calendar views, and seat-upgrade billing flows.',
    tags: ['SaaS', 'UI/UX'],
    filters: ['saas'],
    urlDisplay: 'flowtask-project (TODO(real): live URL)',
    stack: 'Next.js · React · TypeScript',
    lighthouse: 'TODO(real)',
    isConcept: false,
  },
  'veyra-legal': {
    name: 'Veyra Legal',
    typeLine: 'Corporate website · Next.js',
    summary:
      'Advisory website structured around practice directories, partner profiles, and inquiry forms.',
    tags: ['Website', 'Branding'],
    filters: ['websites', 'branding'],
    urlDisplay: 'veyra-legal (TODO(real): live URL)',
    stack: 'Next.js · Tailwind CSS',
    lighthouse: 'TODO(real)',
    isConcept: false,
  },
  'morrow-house': {
    name: 'Morrow House',
    typeLine: 'E-commerce · Next.js',
    summary:
      'Home fragrance and ceramics storefront with scent note breakdowns and slide-out cart drawer.',
    tags: ['Website', 'E-commerce'],
    filters: ['websites', 'branding'],
    urlDisplay: 'morrow-house (TODO(real): live URL)',
    stack: 'Next.js · React · Tailwind CSS',
    lighthouse: 'TODO(real)',
    isConcept: false,
  },
  'veloce-ai': {
    name: 'Veloce AI',
    typeLine: 'Workflow UI · Concept',
    summary:
      'Self-initiated design exploration for a node-based AI workflow editor and dark-mode UI kit.',
    tags: ['UI/UX', 'Design System'],
    filters: ['saas', 'branding'],
    urlDisplay: 'concept / internal study',
    stack: 'Next.js · React · TypeScript',
    lighthouse: 'TODO(real)',
    isConcept: true,
  },
  'krono-pay': {
    name: 'Krono Pay',
    typeLine: 'Fintech landing · Concept',
    summary:
      'Self-initiated landing page and product visual exploration for a payments platform.',
    tags: ['Website', 'Branding'],
    filters: ['websites', 'branding'],
    urlDisplay: 'concept / internal study',
    stack: 'Next.js · Tailwind CSS',
    lighthouse: 'TODO(real)',
    isConcept: true,
  },
  'maison-aura': {
    name: 'Maison Aura',
    typeLine: 'Spatial web · Concept',
    summary:
      'Self-initiated visual study for an editorial gallery and interactive product showcase.',
    tags: ['Website', 'Branding'],
    filters: ['websites', 'branding'],
    urlDisplay: 'concept / internal study',
    stack: 'Next.js · WebGL',
    lighthouse: 'TODO(real)',
    isConcept: true,
  },
  'axon-robotics': {
    name: 'Axon Robotics',
    typeLine: 'Product site · Concept',
    summary:
      'Self-initiated concept site for a hardware robotics launch with spec sheets and key visuals.',
    tags: ['Website', 'Branding'],
    filters: ['websites', 'branding'],
    urlDisplay: 'concept / internal study',
    stack: 'Next.js · Tailwind CSS',
    lighthouse: 'TODO(real)',
    isConcept: true,
  },
};

export function getSpecProjects() {
  return PROJECTS.map((p) => {
    const meta = SPEC_META[p.slug] || {};
    return {
      slug: p.slug,
      name: meta.name || p.client,
      year: p.year,
      typeLine: meta.typeLine || p.category,
      summary: meta.summary || p.overviewIntro,
      tags: meta.tags || [p.category],
      filters: meta.filters || ['websites'],
      image: p.coverImg || p.heroImg,
      urlDisplay: meta.urlDisplay || 'TODO(real): live URL',
      stack: meta.stack || (p.tech || []).slice(0, 3).join(' · '),
      lighthouse: meta.lighthouse || 'TODO(real)',
      isConcept: typeof meta.isConcept === 'boolean' ? meta.isConcept : Boolean(p.isConcept),
      role: p.role,
      timeline: p.timeline,
      deliverables: p.deliverables || [],
      challenge: p.challengeBrief || p.challenge,
      solution: p.solutionBrief || p.solution,
      screens: p.screens || {},
      heroImg: p.heroImg,
      heroCaption: p.heroCaption,
      nextSlug: p.nextSlug,
      prevSlug: p.prevSlug,
      raw: p,
    };
  });
}

export function getSpecProjectBySlug(slug) {
  return getSpecProjects().find((p) => p.slug === slug) || null;
}
