import Image from 'next/image';

export function Label({ children, className = '' }) {
  return <span className={`t-label ${className}`}>{children}</span>;
}

export function SectionHeader({ index, name, meta }) {
  return (
    <div className="section-header">
      <span className="section-header__index">[{index}]</span>
      <span className="section-header__name">{name}</span>
      <span className="section-header__rule" aria-hidden="true" />
      {meta && <span className="section-header__meta">{meta}</span>}
    </div>
  );
}

export function BrowserFrame({
  url,
  src,
  alt,
  captionLeft,
  captionRight,
  priority = false,
  hero = false,
  sizes = '(max-width: 1024px) 100vw, 1240px',
}) {
  return (
    <figure className="browser-frame" style={{ margin: 0 }}>
      <div className="browser-frame__bar">
        <span className="browser-frame__dots" aria-hidden="true">
          <span className="browser-frame__dot" />
          <span className="browser-frame__dot" />
          <span className="browser-frame__dot" />
        </span>
        <span className="browser-frame__url">{url}</span>
      </div>
      <div className={`browser-frame__media ${hero ? 'browser-frame__media--hero' : ''}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          style={{ objectFit: 'cover', objectPosition: 'top center' }}
        />
      </div>
      {(captionLeft || captionRight) && (
        <figcaption className="browser-frame__caption">
          <span>{captionLeft}</span>
          <span>{captionRight}</span>
        </figcaption>
      )}
    </figure>
  );
}

export function Stat({ value, label }) {
  return (
    <div className="stat-cell">
      <p className="stat-cell__value">{value}</p>
      <p className="stat-cell__label">{label}</p>
    </div>
  );
}
