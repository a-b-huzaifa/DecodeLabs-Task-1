import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiYoutube, FiFacebook } from 'react-icons/fi';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo} aria-label="KickVault Home">
            KICK<span>VAULT</span>
          </Link>
          <p className={styles.tagline}>Where Champions Gear Up</p>
          <div className={styles.socials}>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer" className={styles.socialLink}><FiInstagram /></a>
            <a href="https://twitter.com" aria-label="Twitter / X" target="_blank" rel="noopener noreferrer" className={styles.socialLink}><FiTwitter /></a>
            <a href="https://youtube.com" aria-label="YouTube" target="_blank" rel="noopener noreferrer" className={styles.socialLink}><FiYoutube /></a>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className={styles.socialLink}><FiFacebook /></a>
          </div>
        </div>

        <div className={styles.columns}>
          <div className={styles.col}>
            <h3 className={styles.colHead}>Shop</h3>
            <ul className={styles.colLinks}>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop?category=boots">Boots</Link></li>
              <li><Link to="/shop?category=jerseys">Jerseys</Link></li>
              <li><Link to="/shop?category=balls">Balls</Link></li>
              <li><Link to="/shop?category=accessories">Accessories</Link></li>
            </ul>
          </div>
          <div className={styles.col}>
            <h3 className={styles.colHead}>Collections</h3>
            <ul className={styles.colLinks}>
              <li><Link to="/collections">All Collections</Link></li>
              <li><Link to="/shop?new=true">New Arrivals</Link></li>
              <li><Link to="/shop?featured=true">Featured</Link></li>
            </ul>
          </div>
          <div className={styles.col}>
            <h3 className={styles.colHead}>Company</h3>
            <ul className={styles.colLinks}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>
          © {year} KICKVAULT. All rights reserved by ServSol Technologies.
        </p>
        <p className={styles.subtext}>
          Built with React · Powered by MERN Stack
        </p>
      </div>
    </footer>
  );
}
