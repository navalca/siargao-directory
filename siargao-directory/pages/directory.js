import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import styles from '../styles/Directory.module.css';

const SAMPLE_LISTINGS = [
  {
    id: '1',
    name: 'Kermit Surf & Dive Resort',
    category: 'Hotels & Resorts',
    description: 'Beachfront resort steps from Cloud 9. Known for consistent service and a loyal surf community.',
    address: 'Cloud 9, General Luna, Siargao',
    phone: '+63 912 000 0001',
    website: 'https://kermitsiargao.com',
    facebook: '',
    priceRange: '₱2,500 – ₱6,000/night',
    image: '',
    verified: true,
  },
  {
    id: '2',
    name: 'Harana Surf Resort',
    category: 'Hotels & Resorts',
    description: 'A boutique resort with a reputation for warm service and excellent food. Great for families and couples.',
    address: 'General Luna, Siargao',
    phone: '+63 912 000 0002',
    website: '',
    facebook: 'https://facebook.com/haranasurfresort',
    priceRange: '₱3,000 – ₱8,000/night',
    image: '',
    verified: true,
  },
  {
    id: '3',
    name: 'Juan dela Cruz – Island Tour Guide',
    category: 'Accredited Tour Guides',
    description: 'DOT-accredited guide with 8 years of island hopping tours. Fluent in English, Visayan, and Tagalog.',
    address: 'General Luna, Siargao',
    phone: '+63 912 000 0003',
    website: '',
    facebook: '',
    priceRange: '₱1,500/day',
    image: '',
    verified: true,
  },
  {
    id: '4',
    name: 'Maria Santos – Surfing & Nature Guide',
    category: 'Accredited Tour Guides',
    description: 'Licensed guide specializing in mangrove tours, surfing orientation, and heritage trails.',
    address: 'Dapa, Siargao',
    phone: '+63 912 000 0004',
    website: '',
    facebook: '',
    priceRange: '₱1,200/day',
    image: '',
    verified: true,
  },
];

const CATEGORIES = ['All', 'Hotels & Resorts', 'Accredited Tour Guides'];

export default function Directory() {
  const router = useRouter();
  const { category: queryCategory } = router.query;
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (queryCategory) setActiveCategory(queryCategory);
  }, [queryCategory]);

  const filtered = SAMPLE_LISTINGS.filter((l) => {
    const matchesCategory = activeCategory === 'All' || l.category === activeCategory;
    const matchesSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Head>
        <title>Directory — Siargao Directory</title>
        <meta name="description" content="Browse verified hotels, resorts, and tour guides in Siargao Island." />
      </Head>

      <Navbar />

      <main>
        <section className={styles.header}>
          <div className="container">
            <h1 className={styles.title}>Verified Directory</h1>
            <p className={styles.subtitle}>Every listing below has been manually reviewed and approved.</p>
          </div>
        </section>

        <section className={styles.filters}>
          <div className={`container ${styles.filterInner}`}>
            <div className={styles.categoryTabs}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.tab} ${activeCategory === cat ? styles.activeTab : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="text"
              placeholder="Search listings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </section>

        <section className={styles.listings}>
          <div className="container">
            {filtered.length === 0 ? (
              <div className={styles.empty}>
                <p>No listings found. Try adjusting your search or category.</p>
              </div>
            ) : (
              <div className={styles.grid}>
                {filtered.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
