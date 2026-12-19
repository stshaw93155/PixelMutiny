import Link from 'next/link';
import { AGENCY_INFO } from '../../data/pricing';

export const metadata = {
  title: 'Privacy Policy — PixelMutiny DigiMedia',
  description:
    'Privacy policy for PixelMutiny DigiMedia Private Limited covering inquiries, confidentiality, and data handling.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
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
          <h1 className="pm-h1 pm-h1--dark">Privacy Policy</h1>
          <p className="pm-mono" style={{ color: 'var(--pm-dark-soft)', marginTop: 14 }}>
            {AGENCY_INFO.legalName} · pixelmutiny.com · Updated Oct 2026
          </p>
        </div>
      </section>

      <section className="pm-band pm-band--flush">
        <div className="pm-container" style={{ maxWidth: 820 }}>
          <div className="pm-card" style={{ gap: 28 }}>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>1. Overview</h2>
              <p className="pm-body">
                We respect your privacy and protect the information you share through pixelmutiny.com. We do not sell, rent, or trade client data to third parties.
              </p>
            </div>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>2. Information we collect</h2>
              <p className="pm-body">
                When you submit an inquiry, we collect your name, email, phone/WhatsApp number, selected plan, budget, timeline, and project notes solely to respond to your request.
              </p>
            </div>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>3. Confidentiality</h2>
              <p className="pm-body">
                Unpublished briefs, wireframes, repositories, and business details are kept confidential. Mutual NDAs are signed upon request before discovery.
              </p>
            </div>
            <div>
              <h2 className="pm-h3" style={{ marginBottom: 10 }}>4. Contact</h2>
              <p className="pm-body">
                For privacy requests, email{' '}
                <a href={`mailto:${AGENCY_INFO.email}`} className="pm-link-arrow" style={{ fontSize: '0.9375rem' }}>
                  {AGENCY_INFO.email}
                </a>
                . Jurisdiction: India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
