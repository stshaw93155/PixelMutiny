'use client';

import Link from 'next/link';

export default function ErrorBoundary({ reset }) {
  return (
    <section className="pm-band pm-band--flush" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="pm-container">
        <p className="pm-eyebrow">Error</p>
        <h1 className="pm-h1" style={{ marginBottom: 16 }}>
          Something broke on this page.
        </h1>
        <p className="pm-lead" style={{ marginBottom: 30 }}>
          Try reloading the view or return to the homepage.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button type="button" onClick={() => reset()} className="pm-btn pm-btn--accent">
            Retry
          </button>
          <Link href="/" className="pm-btn pm-btn--outline">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
