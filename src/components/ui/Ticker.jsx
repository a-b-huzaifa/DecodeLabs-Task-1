import React from 'react';
import styles from './Ticker.module.css';

const DEFAULT_ITEMS = [
  "FREE SHIPPING ON ORDERS OVER $100",
  "NEW ADIDAS PREDATOR ELITE NOW IN STOCK",
  "USE CODE KICKVAULT10 FOR 10% OFF",
  "EXCLUSIVE CHAMPIONS LEAGUE MATCH BALLS AVAILABLE",
  "OVER 10,000 PRODUCTS · 50+ BRANDS",
  "FREE RETURNS WITHIN 30 DAYS",
];

export default function Ticker({ items = DEFAULT_ITEMS }) {
  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div className={styles.ticker} aria-label="Store announcements" role="marquee">
      <div className={styles.inner}>
        {allItems.map((item, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.dot} aria-hidden="true">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
