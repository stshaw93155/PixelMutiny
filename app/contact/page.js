'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { AGENCY_INFO, PLAN_SELECT_OPTIONS } from '../../data/pricing';

const LEGACY_PLAN_MAP = {
  'web-business-pro': 'website-sprint',
  'bundle-brand-growth': 'lead-system-sprint',
  'lead-automation-pro': 'lead-system-sprint',
  'site-care': 'site-care',
  'growth-engine': 'growth-engine',
  'web-partner': 'web-partner',
  'website-sprint': 'website-sprint',
  'lead-system-sprint': 'lead-system-sprint',
  'not-sure': 'not-sure',
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get('plan') || searchParams.get('service') || '';
  const initialPlan = LEGACY_PLAN_MAP[planParam] || 'not-sure';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyUrl: '',
    plan: initialPlan,
    brief: '',
    website_hp: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    const mapped = LEGACY_PLAN_MAP[planParam];
    if (mapped) {
      setFormData((prev) => ({ ...prev, plan: mapped }));
    }
  }, [planParam]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const selectedPlan =
        PLAN_SELECT_OPTIONS.find((opt) => opt.value === formData.plan)?.label ||
        'Not sure yet — recommend a plan';

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          companyUrl: formData.companyUrl.trim(),
          brief: formData.brief.trim(),
          website_hp: formData.website_hp,
          services: [selectedPlan],
          budget: selectedPlan,
          timeline: 'Strategy Call',
          currency: 'INR',
          estimatedTotal: selectedPlan,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit your request. Please try again.');
      }

      setSubmittedData({
        name: formData.name.trim(),
        email: formData.email.trim(),
        plan: selectedPlan,
      });
    } catch (err) {
      setSubmitError(
        err.message ||
          `Submission failed. Please email us directly at ${AGENCY_INFO.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="pm-subpage-hero-dark">
        <div className="pm-glow-gold pm-glow-hero" aria-hidden="true" />
        <div className="pm-container" style={{ position: 'relative', zIndex: 2 }}>
          <p className="pm-eyebrow pm-eyebrow--gold">Talk to an Expert</p>
          <h1 className="pm-h1 pm-h1--dark pm-h1--subpage" style={{ maxWidth: 740 }}>
            Let&apos;s map your next sprint or monthly retainer.
          </h1>
          <p className="pm-lead pm-lead--dark" style={{ marginTop: 16, maxWidth: 640 }}>
            Share your website and goals. We reply within 24 business hours with clear next steps and a 20-minute strategy call slot.
          </p>
        </div>
      </section>

      <section className="pm-section pm-section--light pm-section--no-border">
        <div className="pm-container">
          <div className="pm-contact-grid">
            {/* Left Info Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="pm-info-box">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <Mail size={18} color="#09090B" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#71717A' }}>
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${AGENCY_INFO.email}`}
                      style={{ fontSize: 15, fontWeight: 600, color: '#09090B', textDecoration: 'none' }}
                    >
                      {AGENCY_INFO.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <MessageCircle size={18} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#71717A' }}>
                      WhatsApp
                    </div>
                    <a
                      href={AGENCY_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: 15, fontWeight: 600, color: '#09090B', textDecoration: 'none' }}
                    >
                      {AGENCY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <MapPin size={18} color="#09090B" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#71717A' }}>
                      Office
                    </div>
                    <p style={{ fontSize: 14, color: '#09090B', margin: 0, lineHeight: 1.55 }}>
                      {AGENCY_INFO.address}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <Clock size={18} color="#09090B" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#71717A' }}>
                      Studio Hours ({AGENCY_INFO.timezone})
                    </div>
                    <p style={{ fontSize: 14, color: '#09090B', margin: 0 }}>
                      {AGENCY_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column — 6 Clean Fields */}
            <div className="pm-form-card">
              {!submittedData ? (
                <form onSubmit={handleSubmit} className="pm-form-grid" noValidate>
                  <input
                    type="text"
                    name="website_hp"
                    value={formData.website_hp}
                    onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="pm-form-grid pm-form-grid--2">
                    <div className="pm-field">
                      <label htmlFor="contact-name" className="pm-label">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`pm-input ${errors.name ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <p className="pm-error-text">{errors.name}</p>}
                    </div>

                    <div className="pm-field">
                      <label htmlFor="contact-email" className="pm-label">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="aarav@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`pm-input ${errors.email ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <p className="pm-error-text">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="pm-form-grid pm-form-grid--2">
                    <div className="pm-field">
                      <label htmlFor="contact-phone" className="pm-label">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="pm-input"
                      />
                    </div>

                    <div className="pm-field">
                      <label htmlFor="contact-url" className="pm-label">
                        Current Website URL
                      </label>
                      <input
                        id="contact-url"
                        type="url"
                        placeholder="https://yourcompany.com"
                        value={formData.companyUrl}
                        onChange={(e) => setFormData({ ...formData, companyUrl: e.target.value })}
                        className="pm-input"
                      />
                    </div>
                  </div>

                  <div className="pm-field">
                    <label htmlFor="contact-plan" className="pm-label">
                      Plan Selection
                    </label>
                    <select
                      id="contact-plan"
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="pm-select"
                    >
                      {PLAN_SELECT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-field">
                    <label htmlFor="contact-brief" className="pm-label">
                      Project Details
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      placeholder="Tell us about your business, what isn't converting right now, and your target timeline..."
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      className="pm-textarea"
                    />
                  </div>

                  {submitError && (
                    <div className="pm-alert-error" role="alert">
                      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="pm-btn pm-btn--ink pm-btn--lg pm-btn--full"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Submitting request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Strategy Call</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '24px 8px' }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      backgroundColor: '#ECFDF5',
                      color: '#059669',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16,
                    }}
                  >
                    <CheckCircle2 size={28} />
                  </div>
                  <h2 className="pm-h3">Strategy call request received</h2>
                  <p className="pm-body" style={{ maxWidth: 420, margin: '12px auto 24px' }}>
                    Thanks, {submittedData.name}. We&apos;ll review your details for{' '}
                    <strong style={{ color: '#09090B' }}>{submittedData.plan}</strong> and reply to{' '}
                    <strong style={{ color: '#09090B' }}>{submittedData.email}</strong> within 24 business hours.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <Link href="/works" className="pm-btn pm-btn--outline">
                      Browse Selected Work
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          companyUrl: '',
                          plan: 'not-sure',
                          brief: '',
                          website_hp: '',
                        });
                      }}
                      className="pm-btn pm-btn--ghost"
                    >
                      Submit another inquiry
                    </button>
                  </div>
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
        <div className="pm-subpage-top pm-container" style={{ paddingBottom: 96 }}>
          <p className="pm-body">Loading contact form...</p>
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
