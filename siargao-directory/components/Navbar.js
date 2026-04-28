import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span>Siargao Directory</span>
        </Link>

        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <Link href="/directory" className={styles.link}>Directory</Link>
          <Link href="/directory?category=Hotels+%26+Resorts" className={styles.link}>Hotels</Link>
          <Link href="/directory?category=Accredited+Tour+Guides" className={styles.link}>Tour Guides</Link>
          <Link href="/apply" className={`btn btn-primary ${styles.cta}`}>List Your Business</Link>
        </div>

        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
