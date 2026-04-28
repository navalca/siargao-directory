import Head from 'next/head';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Apply.module.css';

export default function Apply() {
  const [form, setForm] = useState({
    name: '',
    category: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    facebook: '',
    priceRange: '',
    licenseNumber: '',
    ownerName: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json();
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }

    setLoading(false);
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className={styles.successPage}>
          <div className={styles.successBox}>
            <span className={styles.successIcon}>✓</span>
            <h2>Application Received</h2>
            <p>We'll review your submission and get back to you within 3–5 business days. If approved, your listing will appear with a Verified badge.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Apply for Listing — Siargao Directory</title>
        <meta name="description" content="Apply to have your Siargao business listed in our verified directory." />
      </Head>

      <Navbar />

      <main className={styles.main}>
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.sidebar}>
              <h1 className={styles.title}>Apply for a<br /><em>Verified Listing</em></h1>
              <p className={styles.intro}>We review every application manually. If your business meets our standards, you'll receive a Verified badge that tourists can trust.</p>

              <div className={styles.standards}>
                <h4>What we check</h4>
                <ul>
                  <li>Valid business registration or DTI permit</li>
                  <li>DOT accreditation (for tour guides)</li>
                  <li>Accurate contact information</li>
                  <li>Legitimate operation in Siargao</li>
                </ul>
              </div>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.section}>
                <h3>Business Information</h3>

                <div className="form-group">
                  <label htmlFor="name">Business Name *</label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="e.g. Kermit Surf Resort" />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Category *</label>
                  <select id="category" name="category" required value={form.category} onChange={handleChange}>
                    <option value="">Select a category</option>
                    <option value="Hotels & Resorts">Hotels & Resorts</option>
                    <option value="Accredited Tour Guides">Accredited Tour Guides</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description *</label>
                  <textarea id="description" name="description" required rows={4} value={form.description} onChange={handleChange} placeholder="Describe your business, what makes it unique, and what tourists can expect." />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address *</label>
                  <input id="address" name="address" type="text" required value={form.address} onChange={handleChange} placeholder="e.g. General Luna, Siargao Island" />
                </div>

                <div className="form-group">
                  <label htmlFor="priceRange">Price Range</label>
                  <input id="priceRange" name="priceRange" type="text" value={form.priceRange} onChange={handleChange} placeholder="e.g. ₱2,500 – ₱6,000/night" />
                </div>
              </div>

              <div className={styles.section}>
                <h3>Contact Details</h3>

                <div className={styles.row}>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder="+63 912 000 0000" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className="form-group">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="url" value={form.website} onChange={handleChange} placeholder="https://yourwebsite.com" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="facebook">Facebook Page</label>
                    <input id="facebook" name="facebook" type="url" value={form.facebook} onChange={handleChange} placeholder="https://facebook.com/yourpage" />
                  </div>
                </div>
              </div>

              <div className={styles.section}>
                <h3>Verification</h3>

                <div className={styles.row}>
                  <div className="form-group">
                    <label htmlFor="ownerName">Owner / Manager Name *</label>
                    <input id="ownerName" name="ownerName" type="text" required value={form.ownerName} onChange={handleChange} placeholder="Full name" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="licenseNumber">Business Registration / License No. *</label>
                    <input id="licenseNumber" name="licenseNumber" type="text" required value={form.licenseNumber} onChange={handleChange} placeholder="DTI or DOT license number" />
                  </div>
                </div>
              </div>

              {error && <p className={styles.error}>{error}</p>}

              <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>

              <p className={styles.disclaimer}>
                By submitting, you confirm that all information is accurate. False submissions will be permanently blacklisted.
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
