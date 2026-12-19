import Link from 'next/link';
import { SectionHeader } from '../components/spec/SpecPrimitives';
import { AGENCY_INFO } from '../../data/pricing';

export const metadata = {
  title: 'Terms of Use — PixelMutiny DigiMedia',
  description:
    'Terms of Use and engagement standards for PixelMutiny DigiMedia Private Limited.',
  alternates: { canonical: '/terms-of-use' },
};

export default function TermsOfUsePage() {
  return (
    <section className="section section--compact section--no-border" style={{ paddingBottom: 120 }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <div style={{ marginBottom: 28 }}>
          <Link href="/" className="text-link">
            <span aria-hidden="true">←</span>
            <span>Home</span>
          </Link>
        </div>

        <SectionHeader index="LEGAL" name="Terms of Use" meta="Updated Oct 2026" />
        <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
          Terms of Use
        </h1>
        <p className="t-label" style={{ marginBottom: 40 }}>
          {AGENCY_INFO.legalName} · pixelmutiny.com
        </p>

        <div className="form-stack" style={{ gap: 28, borderTop: '1px solid var(--line)', paddingTop: 32 }}>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>1. Acceptance</h2>
            <p className="t-body">
              By using pixelmutiny.com or commissioning work from PixelMutiny DigiMedia Private Limited, you agree to these terms.
            </p>
          </div>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>2. Scope &amp; Pricing</h2>
            <p className="t-body">
              Each engagement is governed by a signed Statement of Work (SOW). Website prices exclude applicable GST and third-party hosting, domain, or SaaS costs.
            </p>
          </div>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>3. Ownership</h2>
            <p className="t-body">
              Once the final invoice is paid, custom source code, Figma files, and project deliverables transfer to the client.
            </p>
          </div>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>4. Contact</h2>
            <p className="t-body">
              Questions? Email{' '}
              <a href={`mailto:${AGENCY_INFO.email}`} className="text-link">
                {AGENCY_INFO.email}
              </a>
              . Governed by the laws of India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
