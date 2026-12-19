import Link from 'next/link';
import { AGENCY_INFO } from '../../data/pricing';

export const metadata = {
  title: 'Terms of Use — PixelMutiny DigiMedia',
  description:
    'Terms of Use and engagement standards for PixelMutiny DigiMedia Private Limited.',
  alternates: { canonical: '/terms-of-use' },
};

export default function TermsOfUsePage() {
  return (
    <>
      <section className="pm-page-hero">
        <div className="pm-container">
          <div style={{ marginBottom: 20 }}>
            <Link href="/" className="pm-link-arrow pm-link-arrow--dark">
              <span aria-hidden="true">←</span>
              <span>Home</span>
            </Link>
          </div>
          <p className="pm-eyebrow pm-eyebrow--dark">Legal</p>
          <h1 className="pm-h1 pm-h1--dark">Terms of Use</h1>
          <p className="pm-mono" style={{ color: 'var(--pm-dark-soft)', marginTop: 14 }}>
            {AGENCY_INFO.legalName} · pixelmutiny.com · Updated Oct 2026
          </p>
        </div>
      </section>

      <section className="pm-band pm-band--flush">
        <div className="pm-container" style={{ maxWidth: 820 }}>
          <div className="pm-card" style={{ gap: 28 }}>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>1. Acceptance</h2>
              <p className="pm-body">
                By using pixelmutiny.com or commissioning work from PixelMutiny DigiMedia Private Limited, you agree to these terms.
              </p>
            </div>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>2. Scope &amp; Pricing</h2>
              <p className="pm-body">
                Each engagement is governed by a signed Statement of Work (SOW). Website prices exclude applicable GST and third-party hosting, domain, or SaaS costs.
              </p>
            </div>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>3. Ownership</h2>
              <p className="pm-body">
                Once the final invoice is paid, custom source code, Figma files, and project deliverables transfer to the client.
              </p>
            </div>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>4. Contact</h2>
              <p className="pm-body">
                Questions? Email{' '}
                <a href={`mailto:${AGENCY_INFO.email}`} className="pm-link-arrow" style={{ fontSize: '0.9375rem' }}>
                  {AGENCY_INFO.email}
                </a>
                . Governed by the laws of India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
