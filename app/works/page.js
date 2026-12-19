import { SectionHeader } from '../components/spec/SpecPrimitives';
import WorkList from '../components/spec/WorkList';
import { getSpecProjects } from '../data/specProjects';

export default function WorksPage() {
  const projects = getSpecProjects();

  return (
    <section className="section section--compact section--no-border" style={{ paddingBottom: 120 }}>
      <div className="container">
        <SectionHeader index="01" name="Work" meta={`${projects.length} entries`} />
        <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
          Selected work &amp; concept studies.
        </h1>
        <p className="t-body" style={{ marginBottom: 40 }}>
          Filter by type below. Self-initiated design explorations are labeled [CONCEPT PROJECT].
        </p>

        <WorkList items={projects} showFilters />
      </div>
    </section>
  );
}
