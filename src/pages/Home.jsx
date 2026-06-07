import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Ticker from '../components/ui/Ticker';
import CounterStat from '../components/ui/CounterStat';
import ProductCard from '../components/ui/ProductCard';
import useScrollReveal from '../hooks/useScrollReveal';
import { products } from '../data/products';
import styles from './Home.module.css';

const CATEGORIES = [
  { label: 'Boots', to: '/shop?category=boots', emoji: '👟' },
  { label: 'Jerseys', to: '/shop?category=jerseys', emoji: '👕' },
  { label: 'Balls', to: '/shop?category=balls', emoji: '⚽' },
  { label: 'Accessories', to: '/shop?category=accessories', emoji: '🧤' },
];

export default function Home() {
  useScrollReveal();

  const featured = products.filter(p => p.featured);
  const newArrivals = products.filter(p => p.newArrival);
  const heroRef = useRef(null);

  // Parallax effect on hero
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const handleScroll = () => {
      const offset = window.scrollY;
      hero.style.backgroundPositionY = `calc(50% + ${offset * 0.4}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main id="main-content">
      {/* ── HERO ── */}
      <section className={styles.hero} ref={heroRef} aria-label="Hero">
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>NEW SEASON · 2025</p>
          <h1 className={styles.heroTitle}>
            KICK<span>VAULT</span>
          </h1>
          <p className={styles.heroSubtitle}>Where Champions Gear Up</p>
          <div className={styles.heroCtas}>
            <Link to="/shop" className={`btn-brutal ${styles.heroBtn}`}>
              Shop Now <FiArrowRight />
            </Link>
            <Link to="/collections" className={`btn-brutal-secondary ${styles.heroBtn}`}>
              Collections
            </Link>
          </div>
        </div>
        <div className={styles.heroDiagonals} aria-hidden="true">
          <span /><span /><span />
        </div>
      </section>

      {/* ── TICKER ── */}
      <Ticker />

      {/* ── FEATURED PRODUCTS ── */}
      <section className={`container ${styles.section}`} aria-labelledby="featured-heading">
        <div className={`section-header reveal reveal-up`}>
          <p className="section-subtitle">Hand-Picked for You</p>
          <h2 className="section-title" id="featured-heading">Featured Gear</h2>
        </div>
        <div className={`grid grid-3 ${styles.productGrid}`}>
          {featured.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              className={`reveal reveal-up delay-${(i % 3) + 1}`}
            />
          ))}
        </div>
        <div className={styles.viewAll}>
          <Link to="/shop" className="btn-brutal">
            View All Products <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* ── CATEGORY SPOTLIGHT ── */}
      <section className={`${styles.categorySection}`} aria-labelledby="categories-heading">
        <div className="container">
          <div className={`section-header reveal reveal-up`}>
            <p className="section-subtitle">Browse by Category</p>
            <h2 className="section-title" id="categories-heading">Find Your Game</h2>
          </div>
          <div className={styles.categoryGrid}>
            {CATEGORIES.map(({ label, to, emoji }, i) => (
              <Link
                key={label}
                to={to}
                className={`${styles.categoryCard} reveal reveal-scale delay-${i + 1}`}
                aria-label={`Shop ${label}`}
              >
                <span className={styles.categoryEmoji} aria-hidden="true">{emoji}</span>
                <span className={styles.categoryLabel}>{label}</span>
                <span className={styles.categoryArrow}><FiArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND STATEMENT ── */}
      <section className={`${styles.statement}`} aria-labelledby="statement-heading">
        <div className="container">
          <p className={`${styles.statementQuote} reveal reveal-up`}>
            "We don't sell equipment. We arm the next generation of champions."
          </p>
          <p className={`${styles.statementSub} reveal reveal-up delay-1`} id="statement-heading">
            — KICKVAULT, EST. 2024
          </p>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className={`container ${styles.statsSection}`} aria-label="Store statistics">
        <div className={styles.statsGrid}>
          <CounterStat value={10000} label="Products" />
          <CounterStat value={50} label="Brands" />
          <CounterStat value={120} label="Countries Shipped" />
          <CounterStat value={50000} label="Happy Athletes" />
        </div>
      </section>

      {/* ── NEW ARRIVALS STRIP ── */}
      <section className={`container ${styles.section}`} aria-labelledby="arrivals-heading">
        <div className={`section-header reveal reveal-up`}>
          <p className="section-subtitle">Just Dropped</p>
          <h2 className="section-title" id="arrivals-heading">New Arrivals</h2>
        </div>
        <div className={styles.arrivalsStrip}>
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className={`${styles.arrivalCard} reveal reveal-right`}
            />
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className={`${styles.newsletter}`} aria-labelledby="newsletter-heading">
        <div className="container">
          <div className={`${styles.newsletterInner} reveal reveal-up`}>
            <div className={styles.newsletterText}>
              <h2 id="newsletter-heading" className={styles.newsletterTitle}>
                STAY IN THE GAME
              </h2>
              <p>Early access to drops, exclusive deals & training content.</p>
            </div>
            <form className={styles.newsletterForm} onSubmit={e => e.preventDefault()} aria-label="Newsletter sign up">
              <input
                type="email"
                placeholder="YOUR@EMAIL.COM"
                aria-label="Email address"
                className={styles.newsletterInput}
                required
              />
              <button type="submit" className={`btn-brutal-dark ${styles.newsletterBtn}`}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
