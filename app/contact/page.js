'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SectionHeader } from '../components/spec/SpecPrimitives';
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

const TIMELINE_OPTIONS = [
  'ASAP (2 weeks)',
  '2–4 weeks',
  '1–2 months',
  'Flexible',
];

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
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const needLabel =
        NEED_OPTIONS.find((o) => o.value === form.need)?.label || 'Not sure yet';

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
      setSubmitError(
        err.message || `Could not send. Email ${AGENCY_INFO.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section section--compact section--no-border" style={{ paddingBottom: 120 }}>
      <div className="container">
        <SectionHeader index="01" name="Contact" meta="Reply within 1 business day" />
        <div className="contact-layout">
          <div className="contact-layout__left">
            <h1 className="t-h1 t-h1--inner" style={{ marginBottom: 16 }}>
              Tell us what you&apos;re building.
            </h1>
            <p className="t-body" style={{ marginBottom: 32 }}>
              20-minute call. We&apos;ll look at your current site and tell you what to fix first. We reply within 1 business day.
            </p>

            <dl className="facts-list">
              <div className="facts-list__row">
                <dt className="facts-list__key">Email</dt>
                <dd className="facts-list__val">
                  <a href={`mailto:${AGENCY_INFO.email}`} className="text-link">
                    {AGENCY_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__key">WhatsApp</dt>
                <dd className="facts-list__val">
                  <a
                    href={AGENCY_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    {AGENCY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__key">Hours</dt>
                <dd className="facts-list__val">{AGENCY_INFO.hours}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__key">Booking link</dt>
                <dd className="facts-list__val">TODO(real): Cal.com URL</dd>
              </div>
            </dl>
          </div>

          <div className="contact-layout__right">
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="form-stack"
                style={{ borderTop: '1px solid var(--line)', paddingTop: 24 }}
                noValidate
              >
                <input
                  type="text"
                  name="website_hp"
                  value={form.website_hp}
                  onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="c-name" className="field__label">
                      Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      className={`field__control ${errors.name ? 'field__control--error' : ''}`}
                      placeholder="Your name"
                    />
                    {errors.name && <p className="field__error">{errors.name}</p>}
                  </div>

                  <div className="field">
                    <label htmlFor="c-email" className="field__label">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`field__control ${errors.email ? 'field__control--error' : ''}`}
                      placeholder="you@company.com"
                    />
                    {errors.email && <p className="field__error">{errors.email}</p>}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="c-phone" className="field__label">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="field__control"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="c-need" className="field__label">
                      What you need
                    </label>
                    <select
                      id="c-need"
                      value={form.need}
                      onChange={(e) => setForm({ ...form, need: e.target.value })}
                      className="field__control"
                    >
                      {NEED_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="c-budget" className="field__label">
                      Budget range
                    </label>
                    <select
                      id="c-budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="field__control"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="c-timeline" className="field__label">
                      Timeline
                    </label>
                    <select
                      id="c-timeline"
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="field__control"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="c-brief" className="field__label">
                    Project details
                  </label>
                  <textarea
                    id="c-brief"
                    rows={5}
                    value={form.brief}
                    onChange={(e) => setForm({ ...form, brief: e.target.value })}
                    className="field__control"
                    placeholder="Current URL, what isn't working, and what you want to ship."
                  />
                </div>

                {submitError && (
                  <p className="field__error" role="alert">
                    {submitError}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn--primary"
                  >
                    <span>{submitting ? 'Sending...' : 'Send inquiry'}</span>
                    <span className="btn__arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ borderTop: '1px solid var(--ink)', paddingTop: 28 }}>
                <p className="t-label t-accent" style={{ marginBottom: 12 }}>
                  [RECEIVED]
                </p>
                <h2 className="t-h3" style={{ marginBottom: 12 }}>
                  Thanks, {submitted.name}.
                </h2>
                <p className="t-body" style={{ marginBottom: 24 }}>
                  We logged your request for {submitted.needLabel}. Expect a reply at {submitted.email} within 1 business day.
                </p>
                <button
                  type="button"
                  className="btn btn--secondary"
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
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <section className="section section--compact section--no-border">
          <div className="container">
            <p className="t-label">Loading contact form...</p>
          </div>
        </section>
      }
    >
      <ContactInner />
    </Suspense>
  );
}
