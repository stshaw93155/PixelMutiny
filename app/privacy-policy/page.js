import Link from 'next/link';
import { SectionHeader } from '../components/spec/SpecPrimitives';
import { AGENCY_INFO } from '../../data/pricing';

export const metadata = {
  title: 'Privacy Policy — PixelMutiny DigiMedia',
  description:
    'Privacy policy for PixelMutiny DigiMedia Private Limited covering inquiries, confidentiality, and data handling.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section section--compact section--no-border" style={{ paddingBottom: 120 }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <div style={{ marginBottom: 28 }}>
          <Link href="/" className="text-link">
            <span aria-hidden="true">←</span>
            <span>Home</span>
          </Link>
        </div>

        <SectionHeader index="LEGAL" name="Privacy Policy" meta="Updated Oct 2026" />
        <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
          Privacy Policy
        </h1>
        <p className="t-label" style={{ marginBottom: 40 }}>
          {AGENCY_INFO.legalName} · pixelmutiny.com
        </p>

        <div className="form-stack" style={{ gap: 28, borderTop: '1px solid var(--line)', paddingTop: 32 }}>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>1. Overview</h2>
            <p className="t-body">
              We respect your privacy and protect the information you share through pixelmutiny.com. We do not sell, rent, or trade client data to third parties.
            </p>
          </div>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>2. Information we collect</h2>
            <p className="t-body">
              When you submit an inquiry, we collect your name, email, phone/WhatsApp number, selected plan, budget, timeline, and project notes solely to respond to your request.
            </p>
          </div>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>3. Confidentiality</h2>
            <p className="t-body">
              Unpublished briefs, wireframes, repositories, and business details are kept confidential. Mutual NDAs are signed upon request before discovery.
            </p>
          </div>
          <div>
            <h2 className="t-h3" style={{ marginBottom: 10 }}>4. Contact</h2>
            <p className="t-body">
              For privacy requests, email{' '}
              <a href={`mailto:${AGENCY_INFO.email}`} className="text-link">
                {AGENCY_INFO.email}
              </a>
              . Jurisdiction: India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
