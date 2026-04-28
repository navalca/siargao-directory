import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <>
      <Head>
        <title>Siargao Directory — Verified Businesses You Can Trust</title>
        <meta name="description" content="The only verified business directory for Siargao Island. Hotels, resorts, and accredited tour guides — every listing manually reviewed." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroBadge}>
              <span className="verified-badge">Manually Verified</span>
            </div>
            <h1 className={styles.heroTitle}>
              Explore Siargao<br />
              <em>with confidence.</em>
            </h1>
            <p className={styles.heroSub}>
              Every hotel, resort, and tour guide on this directory has been personally reviewed and verified. No scams. No surprises.
            </p>
            <div className={styles.heroActions}>
              <Link href="/directory" className="btn btn-primary">Browse Directory</Link>
              <Link href="/apply" className="btn btn-outline">List Your Business</Link>
            </div>
          </div>
          <div className={styles.heroWave}></div>
        </section>

        {/* Trust Bar */}
        <section className={styles.trustBar}>
          <div className="container">
            <div className={styles.trustGrid}>
              <div className={styles.trustItem}>
                <span className={styles.trustIcon}>✓</span>
                <div>
                  <strong>Manually Reviewed</strong>
                  <p>Every listing is personally verified before it appears here.</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <span className={styles.trustIcon}>◈</span>
                <div>
                  <strong>Scam-Free</strong>
                  <p>Fake operators and unlicensed guides never make it through our review.</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <span className={styles.trustIcon}>↻</span>
                <div>
                  <strong>Regularly Updated</strong>
                  <p>Listings are monitored and removed if standards drop.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className={styles.categories}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Browse by Category</h2>
            <p className={styles.sectionSub}>Start with what matters most to your trip.</p>

            <div className={styles.categoryGrid}>
              <Link href="/directory?category=Hotels+%26+Resorts" className={styles.categoryCard}>
                <div className={styles.categoryEmoji}>🏨</div>
                <h3>Hotels & Resorts</h3>
                <p>Verified accommodations from budget-friendly stays to full resort experiences.</p>
                <span className={styles.categoryLink}>Browse listings →</span>
              </Link>

              <Link href="/directory?category=Accredited+Tour+Guides" className={styles.categoryCard}>
                <div className={styles.categoryEmoji}>🧭</div>
                <h3>Accredited Tour Guides</h3>
                <p>Licensed, background-checked guides who know Siargao like the back of their hand.</p>
                <span className={styles.categoryLink}>Browse listings →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* How Verification Works */}
        <section className={styles.howItWorks}>
          <div className="container">
            <h2 className={styles.sectionTitle}>How Verification Works</h2>
            <p className={styles.sectionSub}>We don't list every business. We list the right ones.</p>

            <div className={styles.steps}>
              <div className={styles.step}>
                <span className={styles.stepNum}>01</span>
                <h4>Business Applies</h4>
                <p>The owner submits their business details, licenses, and contact information.</p>
              </div>
              <div className={styles.stepArrow}>→</div>
              <div className={styles.step}>
                <span className={styles.stepNum}>02</span>
                <h4>We Review</h4>
                <p>Our team verifies licenses, checks accreditations, and confirms the business is legitimate.</p>
              </div>
              <div className={styles.stepArrow}>→</div>
              <div className={styles.step}>
                <span className={styles.stepNum}>03</span>
                <h4>Badge Issued</h4>
                <p>Approved listings receive a Verified badge — the signal tourists can trust.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <div className="container">
            <div className={styles.ctaBox}>
              <h2>Own a business in Siargao?</h2>
              <p>Apply to be listed. If you meet our standards, you'll earn a Verified badge that builds real trust with tourists.</p>
              <Link href="/apply" className="btn btn-primary">Apply for Listing</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
