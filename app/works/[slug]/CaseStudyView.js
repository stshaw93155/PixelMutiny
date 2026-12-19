import Link from 'next/link';
import { BrowserFrame, SectionHeader } from '../../components/spec/SpecPrimitives';
import { getSpecProjectBySlug } from '../../data/specProjects';

export default function CaseStudyView({ project, nextProject }) {
  const spec = getSpecProjectBySlug(project.slug);
  const name = spec?.name || project.client;
  const isConcept = spec ? spec.isConcept : Boolean(project.isConcept);
  const stack = spec?.stack || (project.tech || []).join(' · ');
  const urlDisplay = spec?.urlDisplay || 'TODO(real): live URL';
  const lighthouse = spec?.lighthouse || 'TODO(real)';

  const extraShots = [];
  if (project.screens?.fullWidth?.image) {
    extraShots.push({
      src: project.screens.fullWidth.image,
      alt: project.screens.fullWidth.title || `${name} screen`,
      caption: project.screens.fullWidth.caption || `${name} — detail view`,
    });
  }
  if (Array.isArray(project.screens?.sideBySide)) {
    project.screens.sideBySide.forEach((item) => {
      if (item?.image) {
        extraShots.push({
          src: item.image,
          alt: item.title || `${name} view`,
          caption: item.caption || item.title || `${name} — detail`,
        });
      }
    });
  }

  return (
    <article>
      <section className="section section--compact">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <Link href="/works" className="text-link">
              <span aria-hidden="true">←</span>
              <span>All work</span>
            </Link>
          </div>

          <SectionHeader
            index={isConcept ? 'CONCEPT' : 'CLIENT'}
            name={project.category}
            meta={project.year}
          />

          <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
            {name}
          </h1>

          <p className="t-body" style={{ marginBottom: 32 }}>
            {spec?.summary || project.overviewIntro}
          </p>

          <dl className="cs-meta-grid">
            <div className="cs-meta-cell">
              <dt className="t-label">Status</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem' }}>
                {isConcept ? 'Concept project' : 'Client project'}
              </dd>
            </div>
            <div className="cs-meta-cell">
              <dt className="t-label">Role</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem' }}>
                {project.role}
              </dd>
            </div>
            <div className="cs-meta-cell">
              <dt className="t-label">Stack</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem' }}>{stack}</dd>
            </div>
            <div className="cs-meta-cell">
              <dt className="t-label">Year / Score</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem' }}>
                {project.year} · LH: {lighthouse}
              </dd>
            </div>
          </dl>

          <div style={{ marginTop: 40 }}>
            <BrowserFrame
              url={urlDisplay}
              src={project.heroImg}
              alt={`${name} primary interface`}
              captionLeft={project.heroCaption || `${name} — main screen`}
              captionRight={`Stack: ${stack}`}
              priority
              hero
            />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="offers-split" style={{ borderTop: 0, borderBottom: 0 }}>
            <div className="offer-col" style={{ paddingTop: 0, paddingBottom: 0 }}>
              <div>
                <p className="t-label" style={{ marginBottom: 12 }}>[01] Problem</p>
                <p className="t-body">{project.challengeBrief || project.challenge}</p>
              </div>
            </div>
            <div className="offer-col" style={{ paddingTop: 0, paddingBottom: 0 }}>
              <div>
                <p className="t-label" style={{ marginBottom: 12 }}>[02] What we built</p>
                <p className="t-body">{project.solutionBrief || project.solution}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {extraShots.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeader index="03" name="Screens" meta={`${extraShots.length} views`} />
            <div className="cs-shot-grid cs-shot-grid--2">
              {extraShots.map((shot, i) => (
                <BrowserFrame
                  key={`${shot.src}-${i}`}
                  url={`${urlDisplay} — view ${i + 1}`}
                  src={shot.src}
                  alt={shot.alt}
                  captionLeft={shot.caption}
                  captionRight={project.year}
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--alt">
        <div className="container">
          <SectionHeader
            index="04"
            name={isConcept ? 'Scope shipped' : 'What shipped'}
            meta={project.timeline}
          />
          <ul className="plain-list" style={{ maxWidth: 680 }}>
            {(project.deliverables || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="t-label" style={{ marginTop: 20 }}>
            {isConcept
              ? 'Self-initiated concept project. No live conversion metrics claimed.'
              : 'TODO(real): add verified post-launch metrics and live URL once approved by client.'}
          </p>

          <div style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn btn--primary">
              <span>Start a similar project</span>
              <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {nextProject && (
        <section className="section section--compact section--no-border">
          <div className="container">
            <div className="cs-next" style={{ borderTop: 0, padding: '8px 0' }}>
              <div>
                <p className="t-label" style={{ marginBottom: 6 }}>Next project</p>
                <p className="t-h3">{nextProject.client}</p>
              </div>
              <Link href={`/works/${nextProject.slug}`} className="text-link">
                <span>View project</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
