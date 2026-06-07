import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './About.module.css';

const TIMELINE = [
  { year: '2024', event: 'KICKVAULT Founded', desc: 'Born in a basement with one mission: bring pro-grade gear to every player.' },
  { year: '2024', event: 'First 1,000 Orders', desc: 'Within 90 days, 1,000 champions trusted us with their gear.' },
  { year: '2025', event: '50+ Brand Partnerships', desc: 'Nike, Adidas, Puma, New Balance, Under Armour — the vault expanded.' },
  { year: '2025', event: 'International Shipping', desc: 'Now shipping to 120+ countries. The vault is global.' },
];

const TEAM = [
  { name: 'Alex Vault', role: 'Founder & CEO', initials: 'AV' },
  { name: 'Jordan Kick', role: 'Head of Products', initials: 'JK' },
  { name: 'Sam Pitch', role: 'Lead Designer', initials: 'SP' },
  { name: 'Casey Boot', role: 'Head of Logistics', initials: 'CB' },
];

const VALUES = [
  { icon: '⚡', title: 'Performance First', desc: 'Every product is tested by real athletes on real pitches.' },
  { icon: '🌍', title: 'Globally Sourced', desc: 'Direct partnerships with manufacturers across 30 countries.' },
  { icon: '♻️', title: 'Sustainability', desc: 'Committed to eco-friendly packaging and recycled materials by 2026.' },
  { icon: '🏆', title: 'Excellence Always', desc: "If it's not champion-grade, it doesn't enter the vault." },
];

export default function About() {
  useScrollReveal();

  return (
    <main id="main-content" className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-subtitle">Our Story</p>
          <h1 className={styles.pageTitle}>ABOUT KICKVAULT</h1>
        </div>
      </div>

      {/* Brand Story */}
      <section className={`container ${styles.story}`} aria-labelledby="story-heading">
        <div className={`${styles.storyText} reveal reveal-left`}>
          <h2 id="story-heading" className={styles.storyHeading}>
            WE WERE PLAYERS FIRST.
          </h2>
          <p>
            KICKVAULT was born on a cold November pitch with one obsession: why is it so hard for serious players to access serious gear? We were tired of endless browsing, misleading specs, and overpriced kit. So we built something better.
          </p>
          <p>
            The vault is curated by players, for players. Every product you find here has been vetted for performance, authenticity, and value. No filler. No fluff. Just gear that earns its place.
          </p>
        </div>
        <div className={`${styles.storyMark} reveal reveal-right`} aria-hidden="true">
          <span>KV</span>
        </div>
      </section>

      {/* Timeline */}
      <section className={`${styles.timelineSection}`} aria-labelledby="timeline-heading">
        <div className="container">
          <div className="section-header reveal reveal-up">
            <p className="section-subtitle">Our Journey</p>
            <h2 className="section-title" id="timeline-heading">How We Got Here</h2>
          </div>
          <div className={styles.timeline}>
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                className={`${styles.timelineItem} reveal reveal-up delay-${i + 1}`}
              >
                <div className={styles.timelineYear}>{item.year}</div>
                <div className={styles.timelineLine} aria-hidden="true" />
                <div className={styles.timelineContent}>
                  <h3 className={styles.timelineEvent}>{item.event}</h3>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`container ${styles.teamSection}`} aria-labelledby="team-heading">
        <div className="section-header reveal reveal-up">
          <p className="section-subtitle">The People</p>
          <h2 className="section-title" id="team-heading">Meet The Team</h2>
        </div>
        <div className={styles.teamGrid}>
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              className={`${styles.teamCard} reveal reveal-scale delay-${i + 1}`}
            >
              <div className={styles.avatar} aria-hidden="true">{member.initials}</div>
              <h3 className={styles.memberName}>{member.name}</h3>
              <p className={styles.memberRole}>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className={styles.valuesSection} aria-labelledby="values-heading">
        <div className="container">
          <div className="section-header reveal reveal-up">
            <p className="section-subtitle">What We Stand For</p>
            <h2 className="section-title" id="values-heading">Our Values</h2>
          </div>
          <div className={styles.valuesGrid}>
            {VALUES.map((val, i) => (
              <div
                key={val.title}
                className={`${styles.valueCard} reveal reveal-up delay-${i + 1}`}
              >
                <span className={styles.valueIcon} aria-hidden="true">{val.icon}</span>
                <h3 className={styles.valueTitle}>{val.title}</h3>
                <p className={styles.valueDesc}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
