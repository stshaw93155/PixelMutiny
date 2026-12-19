'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AGENCY_INFO } from '../../data/pricing';

const NEED_OPTIONS = [
  { value: 'website-sprint', label: 'Conversion Website Sprint (₹49,999)' },
  { value: 'lead-system-sprint', label: 'Website + Lead System Sprint (₹89,999)' },
  { value: 'site-care', label: 'Site Care & Ops (₹14,999/mo)' },
  { value: 'growth-engine', label: 'Growth & Lead Engine (₹39,999/mo)' },
  { value: 'web-partner', label: 'Product & Web Partner (₹74,999/mo)' },
  { value: 'not-sure', label: 'Not sure yet' },
];

const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹2,50,000',
  '₹2,50,000+',
  'Monthly retainer',
  'Not sure yet',
];

const TIMELINE_OPTIONS = ['ASAP (2 weeks)', '2–4 weeks', '1–2 months', 'Flexible'];

function ContactInner() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get('plan') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    need: NEED_OPTIONS.some((o) => o.value === planParam) ? planParam : 'not-sure',
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    brief: '',
    website_hp: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (NEED_OPTIONS.some((o) => o.value === planParam)) {
      setForm((prev) => ({ ...prev, need: planParam }));
    }
  }, [planParam]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) nextErrors.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const needLabel = NEED_OPTIONS.find((o) => o.value === form.need)?.label || 'Not sure yet';
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          brief: form.brief.trim(),
          website_hp: form.website_hp,
          services: [needLabel],
          budget: form.budget,
          timeline: form.timeline,
          currency: 'INR',
          estimatedTotal: needLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed.');
      setSubmitted({ name: form.name.trim(), email: form.email.trim(), needLabel });
    } catch (err) {
      setSubmitError(err.message || `Could not send. Email ${AGENCY_INFO.email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="pm-page-hero">
        <div className="pm-container">
          <p className="pm-eyebrow pm-eyebrow--dark">Contact</p>
          <h1 className="pm-h1 pm-h1--dark" style={{ maxWidth: '18ch' }}>
            Tell us what you&apos;re building.
          </h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 18 }}>
            20-minute strategy call. We&apos;ll look at your current site and tell you what to fix first. Reply within 1 business day.
          </p>
        </div>
      </section>

      <section className="pm-band pm-band--alt pm-band--flush">
        <div className="pm-container">
          <div className="pm-contact-grid">
            <div className="pm-card">
              <p className="pm-eyebrow">Direct Channels</p>
              <dl className="pm-facts" style={{ margin: '12px 0 0' }}>
                <div className="pm-facts__row">
                  <dt className="pm-facts__key">Email</dt>
                  <dd style={{ margin: 0 }}>
                    <a href={`mailto:${AGENCY_INFO.email}`} className="pm-link-arrow" style={{ fontSize: '0.9rem' }}>
                      {AGENCY_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="pm-facts__row">
                  <dt className="pm-facts__key">WhatsApp</dt>
                  <dd style={{ margin: 0 }}>
                    <a href={AGENCY_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="pm-link-arrow" style={{ fontSize: '0.9rem' }}>
                      {AGENCY_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="pm-facts__row">
                  <dt className="pm-facts__key">Hours</dt>
                  <dd style={{ margin: 0, textAlign: 'right' }}>{AGENCY_INFO.hours}</dd>
                </div>
                <div className="pm-facts__row">
                  <dt className="pm-facts__key">Base</dt>
                  <dd style={{ margin: 0 }}>Delhi NCR, India</dd>
                </div>
                <div className="pm-facts__row">
                  <dt className="pm-facts__key">Booking</dt>
                  <dd style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--pm-ink-soft)' }}>
                    TODO(real): Cal.com URL
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pm-form-card">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="pm-form-stack" noValidate>
                  <input
                    type="text"
                    name="website_hp"
                    value={form.website_hp}
                    onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="pm-form-row pm-form-row--2">
                    <div className="pm-field">
                      <label htmlFor="c-name" className="pm-field__label">Name *</label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`pm-input ${errors.name ? 'pm-input--error' : ''}`}
                        placeholder="Your name"
                      />
                      {errors.name && <p className="pm-error">{errors.name}</p>}
                    </div>

                    <div className="pm-field">
                      <label htmlFor="c-email" className="pm-field__label">Email *</label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`pm-input ${errors.email ? 'pm-input--error' : ''}`}
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className="pm-error">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="pm-form-row pm-form-row--2">
                    <div className="pm-field">
                      <label htmlFor="c-phone" className="pm-field__label">Phone / WhatsApp</label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="pm-input"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div className="pm-field">
                      <label htmlFor="c-need" className="pm-field__label">What you need</label>
                      <select
                        id="c-need"
                        value={form.need}
                        onChange={(e) => setForm({ ...form, need: e.target.value })}
                        className="pm-input"
                      >
                        {NEED_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pm-form-row pm-form-row--2">
                    <div className="pm-field">
                      <label htmlFor="c-budget" className="pm-field__label">Budget range</label>
                      <select
                        id="c-budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="pm-input"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div className="pm-field">
                      <label htmlFor="c-timeline" className="pm-field__label">Timeline</label>
                      <select
                        id="c-timeline"
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="pm-input"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pm-field">
                    <label htmlFor="c-brief" className="pm-field__label">Project details</label>
                    <textarea
                      id="c-brief"
                      rows={5}
                      value={form.brief}
                      onChange={(e) => setForm({ ...form, brief: e.target.value })}
                      className="pm-input"
                      placeholder="Current URL, what isn't working, and what you want to ship."
                    />
                  </div>

                  {submitError && <p className="pm-error" role="alert">{submitError}</p>}

                  <div>
                    <button type="submit" disabled={submitting} className="pm-btn pm-btn--accent">
                      <span>{submitting ? 'Sending...' : 'Book a 20-min call'}</span>
                      <span className="pm-btn__arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <p className="pm-eyebrow">Inquiry Received</p>
                  <h2 className="pm-h3" style={{ marginBottom: 12 }}>
                    Thanks, {submitted.name}.
                  </h2>
                  <p className="pm-body" style={{ marginBottom: 24 }}>
                    We logged your request for {submitted.needLabel}. Expect a reply at {submitted.email} within 1 business day.
                  </p>
                  <button
                    type="button"
                    className="pm-btn pm-btn--outline"
                    onClick={() => {
                      setSubmitted(null);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        need: 'not-sure',
                        budget: BUDGET_OPTIONS[1],
                        timeline: TIMELINE_OPTIONS[1],
                        brief: '',
                        website_hp: '',
                      });
                    }}
                  >
                    Send another inquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <section className="pm-band">
          <div className="pm-container">
            <p className="pm-mono">Loading contact form...</p>
          </div>
        </section>
      }
    >
      <ContactInner />
    </Suspense>
  );
}
