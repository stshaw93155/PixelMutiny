import Link from 'next/link';
import FaqAccordion from '../components/spec/FaqAccordion';
import { GATEWAY_SPRINTS, MONTHLY_RETAINER_PLANS, formatPrice } from '../../data/pricing';

const COMPARISON_ROWS = [
  { label: 'Monthly fee (excl. GST)', values: ['₹14,999', '₹39,999', '₹74,999'] },
  { label: 'Best for', values: ['Launched clients', 'Businesses needing leads', 'Funded startups & agencies'] },
  { label: 'Uptime & security updates', values: ['Included', 'Included', 'Included'] },
  { label: 'Speed & SEO health checks', values: ['Included', 'Included', 'Included'] },
  { label: 'Content / UI edits', values: ['Up to 3 hrs/mo', 'Included in scope', 'Async queue'] },
  { label: 'New landing page / test', values: ['—', '1 per month', 'Ongoing CRO'] },
  { label: 'CRM & WhatsApp upkeep', values: ['—', 'Included', 'Included'] },
  { label: 'Ad / social creatives', values: ['—', '4–6 per month', 'On request'] },
  { label: 'Task turnaround', values: ['Ticketed', 'Scheduled', '1 active, 48-hr updates'] },
  { label: 'Communication', values: ['Email / WhatsApp', 'Monthly 30-min call', 'Priority Slack / WhatsApp'] },
  { label: 'Minimum term', values: ['Monthly', '3 months', '3 months'] },
];

const SERVICES_FAQ = [
  {
    q: 'How long does a build take?',
    a: 'Conversion Website Sprints take 12–15 days. Website + Lead System Sprints take 3–4 weeks. Timelines start once content and access are shared.',
  },
  {
    q: 'Who owns the code and design files?',
    a: 'You do. Once the final invoice is paid, the Next.js repository, Figma files, and all custom assets transfer to you.',
  },
  {
    q: 'Are hosting and third-party tool fees included?',
    a: 'No. Hosting (Vercel), domain, database (Supabase), CRM, and WhatsApp API fees are billed directly to your accounts.',
  },
  {
    q: 'How many revision rounds are included?',
    a: 'Launch Sprints include two structured revision rounds during design and one QA pass before launch. Extra scope is quoted upfront.',
  },
  {
    q: 'How do payments work?',
    a: 'Launch Sprints are split into milestones defined in the proposal. Retainers are billed upfront on the 1st of each month via Razorpay/UPI Autopay (INR) or Stripe (USD).',
  },
  {
    q: 'What do you need from us to start?',
    a: 'Your offer details, logo and brand assets (if any), rough page copy or notes, and access to your domain and CRM accounts if you have them.',
  },
  {
    q: 'Is there a minimum term on retainers? Do hours roll over?',
    a: 'Growth & Partner plans have a 3-month initial term, then roll monthly with 30 days\' notice. Unused monthly capacity does not roll over.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pm-page-hero">
        <div className="pm-container">
          <p className="pm-eyebrow pm-eyebrow--dark">Services &amp; Pricing</p>
          <h1 className="pm-h1 pm-h1--dark" style={{ maxWidth: '18ch' }}>
            Clear scope. Fixed timelines. Plain pricing.
          </h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 18 }}>
            All prices are in INR, excluding applicable GST. International teams can pay in USD via Stripe.
          </p>
          <div className="pm-hero__actions">
            <a href="#sprints" className="pm-btn pm-btn--accent pm-btn--sm">
              Launch Sprints
            </a>
            <a href="#retainers" className="pm-btn pm-btn--outline-dark pm-btn--sm">
              Monthly Retainers
            </a>
          </div>
        </div>
      </section>

      {/* Launch Sprints */}
      <section id="sprints" className="pm-band">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">One-Time Launch Sprints</p>
            <h2 className="pm-h2">Start with a fixed-scope build.</h2>
          </div>

          <div className="pm-grid-2">
            {GATEWAY_SPRINTS.map((sprint, idx) => (
              <article
                key={sprint.id}
                className={`pm-card ${idx === 1 ? 'pm-card--accent-top' : ''}`}
              >
                <div>
                  <div className="pm-tags" style={{ marginBottom: 14 }}>
                    <span className="pm-tag">{sprint.timeline}</span>
                    <span className="pm-tag">One-Time</span>
                  </div>
                  <h3 className="pm-h3" style={{ marginBottom: 10 }}>{sprint.name}</h3>
                  <p className="pm-body">{sprint.tagline}</p>

                  <ul className="pm-checklist">
                    {sprint.scope.map((item) => (
                      <li key={item}>
                        <span className="pm-checklist__mark" aria-hidden="true">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, margin: '0 0 6px', color: 'var(--pm-ink)' }}>
                    {formatPrice(sprint.priceINR, 'INR')}
                  </p>
                  {sprint.note && (
                    <p className="pm-mono" style={{ color: 'var(--pm-ink-soft)', margin: '0 0 18px' }}>
                      {sprint.note}
                    </p>
                  )}
                  <Link href={`/contact?plan=${sprint.slug}`} className="pm-btn pm-btn--accent pm-btn--full">
                    <span>{sprint.ctaLabel}</span>
                    <span className="pm-btn__arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Retainers Table */}
      <section id="retainers" className="pm-band pm-band--alt">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">Monthly Partner Retainers</p>
            <h2 className="pm-h2">Compare monthly plans.</h2>
            <p className="pm-lead">
              Offer 10–15% off a Launch Sprint when paired with a 3-month upfront retainer commitment.
            </p>
          </div>

          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Deliverable</th>
                  {MONTHLY_RETAINER_PLANS.map((plan) => (
                    <th key={plan.id}>{plan.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td style={{ color: 'var(--pm-ink-soft)' }}>{row.label}</td>
                    {row.values.map((val, idx) => (
                      <td key={`${row.label}-${idx}`}>{val}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td style={{ color: 'var(--pm-ink-soft)' }}>Next step</td>
                  {MONTHLY_RETAINER_PLANS.map((plan) => (
                    <td key={plan.id}>
                      <Link href={`/contact?plan=${plan.slug}`} className="pm-link-arrow">
                        <span>{plan.ctaLabel}</span>
                        <span className="pm-btn__arrow" aria-hidden="true">→</span>
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="pm-band pm-band--surface pm-band--flush">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">FAQ</p>
            <h2 className="pm-h2">Common questions.</h2>
          </div>

          <div className="pm-accordion">
            <FaqAccordion items={SERVICES_FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
