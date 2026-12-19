import Link from 'next/link';
import Image from 'next/image';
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
      <section className="pm-page-hero">
        <div className="pm-container">
          <div style={{ marginBottom: 24 }}>
            <Link href="/works" className="pm-link-arrow pm-link-arrow--dark">
              <span aria-hidden="true">←</span>
              <span>All work</span>
            </Link>
          </div>

          <div className="pm-tags" style={{ marginBottom: 16 }}>
            <span className={`pm-tag ${isConcept ? 'pm-tag--dark-accent' : 'pm-tag--dark'}`}>
              {isConcept ? 'Concept Project' : 'Client Project'}
            </span>
            <span className="pm-tag pm-tag--dark">{project.category}</span>
            <span className="pm-tag pm-tag--dark">{project.year}</span>
          </div>

          <h1 className="pm-h1 pm-h1--dark">{name}</h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 16 }}>
            {spec?.summary || project.overviewIntro}
          </p>

          <dl className="pm-cs-meta">
            <div className="pm-cs-meta__cell">
              <dt className="pm-mono" style={{ color: 'var(--pm-dark-soft)' }}>Status</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem', color: 'var(--pm-dark-ink)' }}>
                {isConcept ? 'Concept study' : 'Client build'}
              </dd>
            </div>
            <div className="pm-cs-meta__cell">
              <dt className="pm-mono" style={{ color: 'var(--pm-dark-soft)' }}>Role</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem', color: 'var(--pm-dark-ink)' }}>
                {project.role}
              </dd>
            </div>
            <div className="pm-cs-meta__cell">
              <dt className="pm-mono" style={{ color: 'var(--pm-dark-soft)' }}>Stack</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem', color: 'var(--pm-dark-ink)' }}>
                {stack}
              </dd>
            </div>
            <div className="pm-cs-meta__cell">
              <dt className="pm-mono" style={{ color: 'var(--pm-dark-soft)' }}>Lighthouse</dt>
              <dd style={{ margin: '6px 0 0', fontSize: '0.9375rem', color: 'var(--pm-dark-ink)' }}>
                {lighthouse}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="pm-band pm-band--alt">
        <div className="pm-container">
          <figure className="pm-browser" style={{ margin: 0 }}>
            <div className="pm-browser__bar">
              <span className="pm-browser__dots" aria-hidden="true">
                <span className="pm-browser__dot" />
                <span className="pm-browser__dot" />
                <span className="pm-browser__dot" />
              </span>
              <span className="pm-browser__url">{urlDisplay}</span>
            </div>
            <div className="pm-browser__img" style={{ aspectRatio: '16 / 9' }}>
              <Image
                src={project.heroImg}
                alt={`${name} main interface`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1240px"
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>
            <figcaption className="pm-browser__caption">
              <span>{project.heroCaption || `${name} — main screen`}</span>
              <span>{project.year}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pm-band">
        <div className="pm-container">
          <div className="pm-grid-2">
            <div className="pm-card">
              <div>
                <p className="pm-eyebrow">01 · Problem</p>
                <h2 className="pm-h3" style={{ marginBottom: 12 }}>What needed fixing</h2>
                <p className="pm-body">{project.challengeBrief || project.challenge}</p>
              </div>
            </div>
            <div className="pm-card">
              <div>
                <p className="pm-eyebrow">02 · Solution</p>
                <h2 className="pm-h3" style={{ marginBottom: 12 }}>What we built</h2>
                <p className="pm-body">{project.solutionBrief || project.solution}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {extraShots.length > 0 && (
        <section className="pm-band pm-band--surface">
          <div className="pm-container">
            <div className="pm-section-head">
              <p className="pm-eyebrow">03 · Screens</p>
              <h2 className="pm-h2">Interface views.</h2>
            </div>

            <div className="pm-grid-2">
              {extraShots.map((shot, i) => (
                <figure key={`${shot.src}-${i}`} className="pm-browser" style={{ margin: 0 }}>
                  <div className="pm-browser__bar">
                    <span className="pm-browser__dots" aria-hidden="true">
                      <span className="pm-browser__dot" />
                      <span className="pm-browser__dot" />
                      <span className="pm-browser__dot" />
                    </span>
                    <span className="pm-browser__url">view-{i + 1}</span>
                  </div>
                  <div className="pm-browser__img">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      style={{ objectFit: 'cover', objectPosition: 'top center' }}
                    />
                  </div>
                  <figcaption className="pm-browser__caption">
                    <span>{shot.caption}</span>
                    <span>{project.year}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pm-band pm-band--alt">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">04 · {isConcept ? 'Concept Scope' : 'What Shipped'}</p>
            <h2 className="pm-h2">Deliverables.</h2>
          </div>

          <div className="pm-card" style={{ maxWidth: 720 }}>
            <ul className="pm-checklist" style={{ marginTop: 0 }}>
              {(project.deliverables || []).map((item) => (
                <li key={item}>
                  <span className="pm-checklist__mark" aria-hidden="true">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pm-mono" style={{ color: 'var(--pm-ink-soft)', marginBottom: 20 }}>
              {isConcept
                ? 'Self-initiated concept project. No live conversion metrics claimed.'
                : 'TODO(real): add verified post-launch metrics and live URL once approved.'}
            </p>
            <Link href="/contact" className="pm-btn pm-btn--accent" style={{ alignSelf: 'flex-start' }}>
              <span>Start a similar project</span>
              <span className="pm-btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {nextProject && (
        <section className="pm-band pm-band--tight pm-band--flush">
          <div className="pm-container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <p className="pm-mono" style={{ color: 'var(--pm-ink-soft)', margin: '0 0 4px' }}>
                Next project
              </p>
              <p className="pm-h3">{nextProject.client}</p>
            </div>
            <Link href={`/works/${nextProject.slug}`} className="pm-link-arrow">
              <span>View project</span>
              <span className="pm-btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}
