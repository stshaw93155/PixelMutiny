import Link from 'next/link';
import { SectionHeader } from '../components/spec/SpecPrimitives';
import FaqAccordion from '../components/spec/FaqAccordion';
import { GATEWAY_SPRINTS, MONTHLY_RETAINER_PLANS, formatPrice } from '../../data/pricing';

const COMPARISON_ROWS = [
  { label: 'Monthly fee (excl. GST)', values: ['₹14,999', '₹39,999', '₹74,999'] },
  { label: 'Target team', values: ['Launched clients', 'Businesses needing leads', 'Funded startups & agencies'] },
  { label: 'Uptime & dependency updates', values: ['Included', 'Included', 'Included'] },
  { label: 'Speed & technical SEO checks', values: ['Included', 'Included', 'Included'] },
  { label: 'Content / UI edits', values: ['Up to 3 hrs/mo', 'Included in scope', 'Async queue'] },
  { label: 'New landing page / funnel test', values: ['—', '1 per month', 'Ongoing CRO'] },
  { label: 'CRM & WhatsApp upkeep', values: ['—', 'Included', 'Included'] },
  { label: 'Ad / social creatives', values: ['—', '4–6 per month', 'On request'] },
  { label: 'Active task queue', values: ['Ticketed', 'Scheduled', '1 active, 48-hr updates'] },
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
    a: 'You do. Once the final invoice is paid, the Next.js repository, Figma files, and all custom assets belong to you.',
  },
  {
    q: 'Are hosting and third-party tool fees included?',
    a: 'No. Hosting (Vercel), domain, database (Supabase), CRM, and WhatsApp API fees are billed directly to your accounts so you keep full control.',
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
      <section className="section section--compact">
        <div className="container">
          <SectionHeader index="01" name="Services" meta="Sprints & retainers" />
          <h1 className="t-h1 t-h1--inner" style={{ maxWidth: '18ch' }}>
            Clear scope. Fixed timelines. Plain pricing.
          </h1>
          <p className="t-body" style={{ marginTop: 20 }}>
            All prices are in INR, excluding applicable GST. USD billing is available for international teams via Stripe.
          </p>
        </div>
      </section>

      {/* Launch Sprints */}
      <section id="sprints" className="section section--alt">
        <div className="container">
          <SectionHeader index="02" name="Launch Sprints" meta="One-time builds" />
          <h2 className="t-h2" style={{ marginBottom: 40 }}>
            Start with a build sprint.
          </h2>

          <div className="offers-split">
            {GATEWAY_SPRINTS.map((sprint) => (
              <div key={sprint.id} className="offer-col">
                <div>
                  <p className="t-label" style={{ marginBottom: 10 }}>
                    {sprint.timeline} · One-time
                  </p>
                  <h3 className="t-h3" style={{ marginBottom: 12 }}>{sprint.name}</h3>
                  <p className="t-body" style={{ fontSize: '0.9375rem', marginBottom: 24 }}>
                    {sprint.tagline}
                  </p>
                  <ul className="plain-list">
                    {sprint.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="offer-col__price" style={{ marginBottom: 8 }}>
                    {formatPrice(sprint.priceINR, 'INR')}
                  </p>
                  {sprint.note && (
                    <p className="t-label" style={{ marginBottom: 18 }}>
                      {sprint.note}
                    </p>
                  )}
                  <Link href={`/contact?plan=${sprint.slug}`} className="btn btn--primary">
                    <span>{sprint.ctaLabel}</span>
                    <span className="btn__arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Retainers Comparison Table */}
      <section id="retainers" className="section">
        <div className="container">
          <SectionHeader index="03" name="Monthly Partner" meta="Tier comparison" />
          <h2 className="t-h2" style={{ marginBottom: 16 }}>
            Compare retainer tiers.
          </h2>
          <p className="t-body" style={{ marginBottom: 40 }}>
            10–15% off a Launch Sprint when paired with a 3-month upfront retainer commitment.
          </p>

          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th style={{ width: '30%' }}>Deliverable</th>
                  {MONTHLY_RETAINER_PLANS.map((plan) => (
                    <th key={plan.id}>{plan.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td style={{ color: 'var(--ink-soft)' }}>{row.label}</td>
                    {row.values.map((val, idx) => (
                      <td key={`${row.label}-${idx}`}>{val}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td style={{ color: 'var(--ink-soft)' }}>Next step</td>
                  {MONTHLY_RETAINER_PLANS.map((plan) => (
                    <td key={plan.id}>
                      <Link href={`/contact?plan=${plan.slug}`} className="text-link">
                        <span>{plan.ctaLabel}</span>
                        <span className="btn__arrow" aria-hidden="true">→</span>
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
      <section id="faq" className="section section--alt section--no-border">
        <div className="container">
          <SectionHeader index="04" name="FAQ" meta="7 questions" />
          <h2 className="t-h2" style={{ marginBottom: 36 }}>
            Common questions.
          </h2>
          <FaqAccordion items={SERVICES_FAQ} />
        </div>
      </section>
    </>
  );
}
