import styles from './ListingCard.module.css';

export default function ListingCard({ listing }) {
  const { name, category, description, address, phone, website, facebook, priceRange, image } = listing;

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        {image ? (
          <img src={image} alt={name} className={styles.image} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span>{category === 'Hotels & Resorts' ? '🏨' : '🧭'}</span>
          </div>
        )}
        <span className={styles.category}>{category}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.name}>{name}</h3>
          <span className="verified-badge">Verified</span>
        </div>

        {description && (
          <p className={styles.description}>{description}</p>
        )}

        <div className={styles.meta}>
          {address && (
            <span className={styles.metaItem}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {address}
            </span>
          )}
          {priceRange && (
            <span className={styles.metaItem}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
              {priceRange}
            </span>
          )}
        </div>

        <div className={styles.actions}>
          {phone && (
            <a href={`tel:${phone}`} className={styles.actionBtn}>
              Call
            </a>
          )}
          {website && (
            <a href={website} target="_blank" rel="noopener noreferrer" className={styles.actionBtn}>
              Website
            </a>
          )}
          {facebook && (
            <a href={facebook} target="_blank" rel="noopener noreferrer" className={styles.actionBtn}>
              Facebook
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
