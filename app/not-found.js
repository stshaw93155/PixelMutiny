import Link from 'next/link';

export const metadata = {
  title: '404 — Page Not Found | PixelMutiny DigiMedia',
  description: 'The requested page does not exist.',
};

export default function NotFound() {
  return (
    <section className="section section--no-border" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <p className="t-label t-accent" style={{ marginBottom: 16 }}>
          [404] NOT FOUND
        </p>
        <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
          This page does not exist.
        </h1>
        <p className="t-body" style={{ marginBottom: 32 }}>
          Check the URL or use the links below to get back.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <Link href="/" className="btn btn--primary">
            <span>Go home</span>
            <span className="btn__arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/works" className="btn btn--secondary">
            <span>See work</span>
          </Link>
          <Link href="/contact" className="btn btn--secondary">
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
