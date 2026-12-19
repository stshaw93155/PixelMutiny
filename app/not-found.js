import Link from 'next/link';

export const metadata = {
  title: '404 — Page Not Found | PixelMutiny DigiMedia',
  description: 'The requested page does not exist.',
};

export default function NotFound() {
  return (
    <section className="pm-band pm-band--flush" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="pm-container">
        <p className="pm-eyebrow">Error 404</p>
        <h1 className="pm-h1" style={{ marginBottom: 16 }}>
          This page does not exist.
        </h1>
        <p className="pm-lead" style={{ marginBottom: 30 }}>
          Check the URL or use one of the links below.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link href="/" className="pm-btn pm-btn--accent">
            <span>Go home</span>
            <span className="pm-btn__arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/works" className="pm-btn pm-btn--outline">
            See work
          </Link>
          <Link href="/contact" className="pm-btn pm-btn--outline">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
