import WorkFilterGrid from '../components/druva/WorkFilterGrid';
import { getSpecProjects } from '../data/specProjects';

export default function WorksPage() {
  const projects = getSpecProjects();

  return (
    <>
      <section className="pm-page-hero">
        <div className="pm-container">
          <p className="pm-eyebrow pm-eyebrow--dark">Work &amp; Case Studies</p>
          <h1 className="pm-h1 pm-h1--dark" style={{ maxWidth: '18ch' }}>
            Client builds and concept studies.
          </h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 18 }}>
            Every project is labeled clearly. Self-initiated visual explorations are marked Concept Project.
          </p>
        </div>
      </section>

      <section className="pm-band pm-band--flush">
        <div className="pm-container">
          <WorkFilterGrid projects={projects} />
        </div>
      </section>
    </>
  );
}
