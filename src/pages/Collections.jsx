import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { products } from '../data/products';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './Collections.module.css';

const COLLECTIONS = [
  {
    id: 'boots',
    title: 'Boots',
    subtitle: 'Engineered for Domination',
    description: 'From lethal strikers to tireless midfielders — find your edge with our handpicked boot collection.',
    image: '/images/boots_nike_mercurial_1779502131460.png',
    cta: 'Shop Boots',
    count: products.filter(p => p.category === 'boots').length,
  },
  {
    id: 'jerseys',
    title: 'Jerseys',
    subtitle: 'Wear Your Identity',
    description: 'Official kits from the world\'s biggest clubs, crafted for performance and style on and off the pitch.',
    image: '/images/jersey_brazil_1779502569055.png',
    cta: 'Shop Jerseys',
    count: products.filter(p => p.category === 'jerseys').length,
  },
  {
    id: 'balls',
    title: 'Balls',
    subtitle: 'Perfect Flight, Every Time',
    description: 'Match quality. Practice precision. Every ball in our vault is FIFA-approved and built to perform.',
    image: '/images/ball_ucl_1779502603655.png',
    cta: 'Shop Balls',
    count: products.filter(p => p.category === 'balls').length,
  },
  {
    id: 'accessories',
    title: 'Accessories',
    subtitle: 'Gear Up Completely',
    description: 'Shin guards, goalkeeper gloves, training equipment — everything you need to complete your arsenal.',
    image: '/images/acc_gloves_1779502656435.png',
    cta: 'Shop Accessories',
    count: products.filter(p => p.category === 'accessories').length,
  },
];

export default function Collections() {
  useScrollReveal();

  return (
    <main id="main-content" className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-subtitle">Browse by Category</p>
          <h1 className={styles.pageTitle}>COLLECTIONS</h1>
          <p className={styles.pageDesc}>Every category. Every level. One vault.</p>
        </div>
      </div>

      {/* Collection Cards */}
      <div className="container">
        <div className={styles.grid}>
          {COLLECTIONS.map((col, i) => (
            <article
              key={col.id}
              className={`${styles.card} reveal reveal-up delay-${(i % 2) + 1}`}
            >
              <div className={styles.cardImage}>
                <img src={col.image} alt={col.title} className={styles.img} loading="lazy" />
                <div className={styles.imgOverlay} />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardSubtitle}>{col.subtitle}</p>
                <h2 className={styles.cardTitle}>{col.title}</h2>
                <p className={styles.cardDesc}>{col.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.cardCount}>{col.count} products</span>
                  <Link
                    to={`/shop?category=${col.id}`}
                    className={`btn-brutal ${styles.cardCta}`}
                    aria-label={`${col.cta} — ${col.count} products available`}
                  >
                    {col.cta} <FiArrowRight />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Sub-categories */}
      <section className={styles.subSection} aria-label="Filter by specific product types">
        <div className="container">
          <div className={`section-header reveal reveal-up`}>
            <p className="section-subtitle">Filter by Type</p>
            <h2 className="section-title">What Are You Looking For?</h2>
          </div>
          <div className={styles.chips}>
            {['Firm Ground Boots', 'Training Boots', 'Club Jerseys', 'National Jerseys', 'Match Balls', 'Training Balls', 'Shin Guards', 'Goalkeeper Gloves'].map((chip, i) => (
              <Link
                key={chip}
                to="/shop"
                className={`${styles.chip} reveal reveal-scale delay-${(i % 4) + 1}`}
              >
                {chip}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
