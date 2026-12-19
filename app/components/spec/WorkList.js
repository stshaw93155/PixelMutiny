'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'websites', label: 'Websites' },
  { id: 'saas', label: 'SaaS' },
  { id: 'branding', label: 'Branding' },
];

export default function WorkList({ items, showFilters = false }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug || '');

  const filtered = showFilters
    ? items.filter((item) =>
        activeFilter === 'all' ? true : item.filters?.includes(activeFilter)
      )
    : items;

  const previewItem =
    filtered.find((item) => item.slug === activeSlug) || filtered[0] || null;

  return (
    <div>
      {showFilters && (
        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === opt.id}
              className={`filter-tab ${activeFilter === opt.id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveFilter(opt.id);
                const next = items.find((i) =>
                  opt.id === 'all' ? true : i.filters?.includes(opt.id)
                );
                if (next) setActiveSlug(next.slug);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <div className="work-layout work-layout--with-preview">
        <div className="work-list">
          {filtered.map((item, idx) => {
            const isActive = previewItem?.slug === item.slug;
            return (
              <Link
                key={item.slug}
                href={`/works/${item.slug}`}
                className={`work-row ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveSlug(item.slug)}
                onFocus={() => setActiveSlug(item.slug)}
                aria-label={`${item.name} — ${item.isConcept ? 'Concept project' : 'Case study'}`}
              >
                <span className="work-row__num">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="work-row__main">
                  <div className="work-row__head">
                    <h3 className="work-row__title">{item.name}</h3>
                    <span className="work-row__meta">
                      {item.typeLine} · {item.year}
                    </span>
                  </div>

                  <p className="work-row__desc">{item.summary}</p>

                  <div className="work-row__tags">
                    {item.isConcept && (
                      <span className="work-row__tag-concept">
                        [CONCEPT PROJECT]
                      </span>
                    )}
                    {item.tags.map((tag) => (
                      <span key={tag}>[{tag}]</span>
                    ))}
                  </div>
                </div>

                <span className="work-row__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            );
          })}
        </div>

        {previewItem && (
          <aside className="work-preview" aria-label="Selected project preview">
            <div className="work-preview__media">
              <Image
                key={previewItem.slug}
                src={previewItem.image}
                alt={`${previewItem.name} interface preview`}
                fill
                sizes="(max-width: 1024px) 0px, 460px"
                className="work-preview__img"
              />
            </div>
            <div className="work-preview__caption">
              <span>{previewItem.name}</span>
              <span>
                {previewItem.isConcept ? 'CONCEPT' : 'CLIENT'} · {previewItem.year}
              </span>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
