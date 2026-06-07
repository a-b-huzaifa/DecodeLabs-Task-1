import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiCheck } from 'react-icons/fi';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './Contact.module.css';

const STORE_INFO = [
  { icon: <FiMapPin />, label: 'Address', value: '88 Anfield Road, Liverpool, L4 0TH, UK' },
  { icon: <FiPhone />, label: 'Phone', value: '+44 151 000 0000' },
  { icon: <FiMail />, label: 'Email', value: 'gear@kickvault.com' },
  { icon: <FiClock />, label: 'Hours', value: 'Mon–Fri: 9am–6pm GMT' },
];

export default function Contact() {
  useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-subtitle">Get in Touch</p>
          <h1 className={styles.pageTitle}>CONTACT US</h1>
          <p className={styles.pageDesc}>Questions, feedback, bulk orders — we're here for all of it.</p>
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        {/* Contact Form */}
        <div className={`${styles.formWrapper} reveal reveal-left`}>
          {submitted ? (
            <div className={styles.success}>
              <div className={styles.successIcon}><FiCheck /></div>
              <h2 className={styles.successTitle}>MESSAGE SENT!</h2>
              <p>We'll get back to you within 24 hours. Thanks for reaching out.</p>
              <button className="btn-brutal" onClick={() => setSubmitted(false)}>Send Another</button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} aria-label="Contact form">
              <h2 className={styles.formTitle}>SEND A MESSAGE</h2>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-name" className={styles.label}>Your Name *</label>
                  <input
                    id="contact-name" type="text" className={styles.input} required
                    value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                    placeholder="Marcus Rashford"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-email" className={styles.label}>Email Address *</label>
                  <input
                    id="contact-email" type="email" className={styles.input} required
                    value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-subject" className={styles.label}>Subject *</label>
                <select
                  id="contact-subject" className={styles.input} required
                  value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))}
                >
                  <option value="">Select a subject</option>
                  <option value="order">Order Enquiry</option>
                  <option value="returns">Returns & Refunds</option>
                  <option value="bulk">Bulk / Team Orders</option>
                  <option value="partnership">Brand Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-message" className={styles.label}>Message *</label>
                <textarea
                  id="contact-message" className={`${styles.input} ${styles.textarea}`} required rows={6}
                  value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button type="submit" className={`btn-brutal ${styles.submitBtn}`}>
                <FiSend /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Store Info */}
        <aside className={`${styles.infoPanel} reveal reveal-right`} aria-label="Store information">
          <h2 className={styles.infoTitle}>STORE INFO</h2>

          <ul className={styles.infoList}>
            {STORE_INFO.map(({ icon, label, value }) => (
              <li key={label} className={styles.infoItem}>
                <span className={styles.infoIcon} aria-hidden="true">{icon}</span>
                <div>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.infoValue}>{value}</span>
                </div>
              </li>
            ))}
          </ul>

          {/* Map Placeholder */}
          <div className={styles.mapPlaceholder} aria-label="Store location map placeholder" role="img">
            <div className={styles.mapGrid} aria-hidden="true">
              {Array.from({ length: 25 }).map((_, i) => (
                <div key={i} className={styles.mapCell} />
              ))}
            </div>
            <div className={styles.mapPin} aria-hidden="true">
              <FiMapPin />
              <span>KICKVAULT HQ</span>
            </div>
          </div>

          <div className={styles.responseNote}>
            <p>⚡ Average response time: <strong>under 2 hours</strong></p>
          </div>
        </aside>
      </div>
    </main>
  );
}
