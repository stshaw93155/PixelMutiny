'use client';

import Link from 'next/link';

export default function ErrorBoundary({ reset }) {
  return (
    <section className="section section--no-border" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <p className="t-label t-accent" style={{ marginBottom: 16 }}>
          [ERROR]
        </p>
        <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
          Something broke on this page.
        </h1>
        <p className="t-body" style={{ marginBottom: 32 }}>
          Try reloading the view or return to the homepage.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <button type="button" onClick={() => reset()} className="btn btn--primary">
            Retry
          </button>
          <Link href="/" className="btn btn--secondary">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
