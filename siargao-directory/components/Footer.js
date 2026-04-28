import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.logo}>◈ Siargao Directory</span>
          <p>The only verified business directory for Siargao Island. Every listing is manually reviewed so tourists can explore with confidence.</p>
        </div>

        <div className={styles.links}>
          <div className={styles.col}>
            <h4>Browse</h4>
            <Link href="/directory?category=Hotels+%26+Resorts">Hotels & Resorts</Link>
            <Link href="/directory?category=Accredited+Tour+Guides">Tour Guides</Link>
          </div>
          <div className={styles.col}>
            <h4>For Businesses</h4>
            <Link href="/apply">Apply for Listing</Link>
            <Link href="/verify">Verification Process</Link>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>© {new Date().getFullYear()} Siargao Directory. All listings manually verified.</p>
        </div>
      </div>
    </footer>
  );
}
