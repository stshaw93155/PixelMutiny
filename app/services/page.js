'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, Clock } from 'lucide-react';
import { useCurrency } from '../components/useCurrency';
import {
  GATEWAY_SPRINTS,
  MONTHLY_RETAINER_PLANS,
  RETAINER_FAQS,
  formatPrice,
} from '../../data/pricing';

export default function ServicesPage() {
  const { currency, setCurrency } = useCurrency();
  const [openFaq, setOpenFaq] = useState(0);

  const isINR = currency === 'INR';
  const activeCurrency = isINR ? 'INR' : 'USD';

  return (
    <>
      {/* DARK LUXURY HERO HEADER */}
      <section className="pm-subpage-hero-dark">
        <div className="pm-glow-gold pm-glow-hero" aria-hidden="true" />
        <div className="pm-container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ maxWidth: 720 }}>
              <p className="pm-eyebrow pm-eyebrow--gold">Monthly Retainers &amp; Launch Sprints</p>
              <h1 className="pm-h1 pm-h1--dark pm-h1--subpage">
                Simple, transparent systems built for monthly growth.
              </h1>
              <p className="pm-lead pm-lead--dark" style={{ marginTop: 18 }}>
                All prices are in {activeCurrency} ({isINR ? 'excl. applicable GST' : 'billed monthly'}). Billed monthly via Razorpay/UPI Autopay or Stripe.
              </p>
            </div>

            <div className="pm-currency-toggle" role="group" aria-label="Display currency">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`pm-currency-toggle__btn ${isINR ? 'is-active' : ''}`}
              >
                INR ₹
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`pm-currency-toggle__btn ${!isINR ? 'is-active' : ''}`}
              >
                USD $
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK A: MONTHLY RETAINERS */}
      <section id="retainers" className="pm-section pm-section--white">
        <div className="pm-container">
          <div className="pm-grid-3">
            {MONTHLY_RETAINER_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`pm-card ${plan.isFeatured ? 'pm-card--featured' : ''}`}
              >
                <div>
                  <div className="pm-badge-row" style={{ marginBottom: 16 }}>
                    {plan.isFeatured ? (
                      <span className="pm-badge pm-badge--gold-solid">Most Popular</span>
                    ) : (
                      <span className="pm-badge pm-badge--light-muted">Monthly Plan</span>
                    )}
                    <span
                      className={`pm-badge ${
                        plan.isFeatured ? 'pm-badge--dark-glass' : 'pm-badge--light-muted'
                      }`}
                    >
                      {plan.targetClient}
                    </span>
                  </div>

                  <h2 className={`pm-h3 ${plan.isFeatured ? 'pm-h3--dark' : ''}`}>
                    {plan.name}
                  </h2>
                  <p
                    className={`pm-body ${plan.isFeatured ? 'pm-body--dark' : ''}`}
                    style={{ marginTop: 8, fontSize: 14 }}
                  >
                    {plan.tagline}
                  </p>

                  <div className="pm-price-row">
                    <span className="pm-price-value">
                      {formatPrice(isINR ? plan.priceINR : plan.priceUSD, activeCurrency)}
                    </span>
                    <span className="pm-price-period">/ month</span>
                  </div>

                  <ul className="pm-card__list">
                    {plan.scope.map((item) => (
                      <li key={item} className="pm-card__list-item">
                        <Check
                          size={16}
                          color={plan.isFeatured ? '#F3D58D' : '#09090B'}
                          style={{ flexShrink: 0, marginTop: 3 }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: 28 }}>
                  <Link
                    href={`/contact?plan=${plan.slug}`}
                    className={`pm-btn pm-btn--full ${
                      plan.isFeatured ? 'pm-btn--white' : 'pm-btn--ink'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Billing & Retention Rules */}
          <div className="pm-rules-grid">
            <div className="pm-rule-card">
              <p className="pm-rule-card__title">Minimum Term</p>
              <p className="pm-rule-card__text">
                3-month initial commitment on Growth &amp; Partner plans; rolling monthly with 30-day notice thereafter.
              </p>
            </div>
            <div className="pm-rule-card">
              <p className="pm-rule-card__title">Auto-Debit Billing</p>
              <p className="pm-rule-card__text">
                Billed upfront on the 1st of each month via Razorpay Subscriptions / UPI Autopay (INR) or Stripe (USD).
              </p>
            </div>
            <div className="pm-rule-card">
              <p className="pm-rule-card__title">No Hour Rollover</p>
              <p className="pm-rule-card__text">
                Unused monthly capacity does not roll over, protecting delivery velocity and margins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK B: ONE-TIME LAUNCH SPRINTS */}
      <section id="sprints" className="pm-section pm-section--light">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow pm-eyebrow--dark-ink">One-Time Launch Sprints</p>
            <h2 className="pm-h2">Need a new build first? Start with a launch sprint.</h2>
            <p className="pm-lead" style={{ maxWidth: 640 }}>
              Incentive: 10–15% off a Launch Sprint when paired with a 3-month upfront retainer commitment.
            </p>
          </div>

          <div className="pm-grid-2">
            {GATEWAY_SPRINTS.map((sprint) => (
              <article key={sprint.id} className="pm-card">
                <div>
                  <div className="pm-badge-row" style={{ marginBottom: 14 }}>
                    <span className="pm-badge pm-badge--light-gold">
                      <Clock size={12} aria-hidden="true" />
                      <span>{sprint.timeline}</span>
                    </span>
                    <span className="pm-badge pm-badge--light-muted">One-Time Sprint</span>
                  </div>

                  <h3 className="pm-h3">{sprint.name}</h3>
                  <p className="pm-body" style={{ marginTop: 8, fontSize: 14 }}>
                    {sprint.tagline}
                  </p>

                  <div className="pm-price-row">
                    <span className="pm-price-value">
                      {formatPrice(isINR ? sprint.priceINR : sprint.priceUSD, activeCurrency)}
                    </span>
                    <span className="pm-price-period">
                      {isINR ? 'excl. GST' : 'one-time'}
                    </span>
                  </div>

                  <ul className="pm-card__list">
                    {sprint.scope.map((item) => (
                      <li key={item} className="pm-card__list-item">
                        <Check
                          size={16}
                          color="#09090B"
                          style={{ flexShrink: 0, marginTop: 3 }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {sprint.note && (
                    <p style={{ fontSize: 13, color: '#7A5C0E', fontWeight: 600, marginTop: 18 }}>
                      {sprint.note}
                    </p>
                  )}
                </div>

                <div style={{ marginTop: 28 }}>
                  <Link
                    href={`/contact?plan=${sprint.slug}`}
                    className="pm-btn pm-btn--ink pm-btn--full"
                  >
                    <span>{sprint.ctaLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK C: 4-QUESTION FAQ */}
      <section className="pm-section pm-section--white pm-section--no-border">
        <div className="pm-container">
          <div className="pm-section-head">
            <p className="pm-eyebrow">FAQ</p>
            <h2 className="pm-h2">Frequently asked questions.</h2>
          </div>

          <div className="pm-faq-list">
            {RETAINER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="pm-faq-item">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="pm-faq-item__trigger"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        color: '#71717A',
                      }}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && <div className="pm-faq-item__answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
