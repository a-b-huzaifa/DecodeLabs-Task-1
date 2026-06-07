import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import styles from './Checkout.module.css';

const STEPS = ['Shipping', 'Payment', 'Confirmation'];

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US'
  });
  const [payment, setPayment] = useState({
    cardName: '', cardNumber: '', expiry: '', cvv: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      const nameParts = user.name ? user.name.split(' ') : [];
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShipping(s => ({
        ...s,
        firstName: s.firstName || nameParts[0] || '',
        lastName: s.lastName || nameParts.slice(1).join(' ') || '',
        email: s.email || user.email || ''
      }));
    }
  }, [user]);

  const shippingCost = cartTotal >= 100 ? 0 : 9.99;
  const total = cartTotal + shippingCost;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(1);
    window.scrollTo({ top: 0 });
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      shippingDetails: {
        name: `${shipping.firstName} ${shipping.lastName}`.trim(),
        email: shipping.email,
        address: shipping.address,
        city: shipping.city,
        postalCode: shipping.zip,
        country: shipping.country
      },
      paymentDetails: {
        cardNumber: payment.cardNumber.replace(/\s/g, ''),
        expiry: payment.expiry,
        cvc: payment.cvv
      },
      items: cartItems.map(item => ({
        product: {
          id: item.product.id,
          name: item.product.name,
          price: item.product.price
        },
        qty: item.qty,
        size: item.size,
        color: item.color
      }))
    };

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        setStep(2);
        clearCart();
        window.scrollTo({ top: 0 });
      } else {
        setError(data.message || 'Validation failed. Please verify details.');
      }
    } catch (err) {
      console.error(err);
      setError('Unable to link with payment vault. Confirm connection.');
    } finally {
      setLoading(false);
    }
  };

  const formatCard = (val) => {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    if (clean.length >= 3) return clean.slice(0, 2) + '/' + clean.slice(2);
    return clean;
  };

  return (
    <main id="main-content" className={styles.page}>
      {/* Step Indicator */}
      <div className={styles.stepBar}>
        <div className="container">
          <div className={styles.steps}>
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div
                  className={`${styles.step} ${i === step ? styles.stepActive : ''} ${i < step ? styles.stepDone : ''}`}
                  aria-current={i === step ? 'step' : undefined}
                >
                  <span className={styles.stepNum}>{i < step ? <FiCheck /> : i + 1}</span>
                  <span className={styles.stepLabel}>{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`${styles.stepLine} ${i < step ? styles.stepLineDone : ''}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        {/* STEP 0: Shipping */}
        {step === 0 && (
          <form className={styles.form} onSubmit={handleShippingSubmit} aria-label="Shipping information form">
            <h2 className={styles.formTitle}>SHIPPING INFO</h2>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="firstName" className={styles.label}>First Name *</label>
                <input id="firstName" type="text" className={styles.input} required value={shipping.firstName}
                  onChange={e => setShipping(s => ({...s, firstName: e.target.value}))} placeholder="Marcus" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="lastName" className={styles.label}>Last Name *</label>
                <input id="lastName" type="text" className={styles.input} required value={shipping.lastName}
                  onChange={e => setShipping(s => ({...s, lastName: e.target.value}))} placeholder="Rashford" />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email *</label>
                <input id="email" type="email" className={styles.input} required value={shipping.email}
                  onChange={e => setShipping(s => ({...s, email: e.target.value}))} placeholder="you@email.com" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="phone" className={styles.label}>Phone</label>
                <input id="phone" type="tel" className={styles.input} value={shipping.phone}
                  onChange={e => setShipping(s => ({...s, phone: e.target.value}))} placeholder="+1 555 000 0000" />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="address" className={styles.label}>Street Address *</label>
              <input id="address" type="text" className={styles.input} required value={shipping.address}
                onChange={e => setShipping(s => ({...s, address: e.target.value}))} placeholder="123 Anfield Road" />
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="city" className={styles.label}>City *</label>
                <input id="city" type="text" className={styles.input} required value={shipping.city}
                  onChange={e => setShipping(s => ({...s, city: e.target.value}))} placeholder="Liverpool" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="zip" className={styles.label}>ZIP / Postal Code *</label>
                <input id="zip" type="text" className={styles.input} required value={shipping.zip}
                  onChange={e => setShipping(s => ({...s, zip: e.target.value}))} placeholder="L4 0TH" />
              </div>
            </div>
            <button type="submit" className={`btn-brutal ${styles.nextBtn}`}>
              Continue to Payment →
            </button>
          </form>
        )}

        {/* STEP 1: Payment */}
        {step === 1 && (
          <form className={styles.form} onSubmit={handlePaymentSubmit} aria-label="Payment information form">
            <h2 className={styles.formTitle}>PAYMENT</h2>
            {error && (
              <div className={styles.errorAlert}>
                {error}
              </div>
            )}
            <div className={styles.cardMockup} aria-hidden="true">
              <span className={styles.cardChip} />
              <span className={styles.cardNum}>{payment.cardNumber || '•••• •••• •••• ••••'}</span>
              <div className={styles.cardBottom}>
                <span>{payment.cardName || 'CARDHOLDER NAME'}</span>
                <span>{payment.expiry || 'MM/YY'}</span>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="cardName" className={styles.label}>Name on Card *</label>
              <input id="cardName" type="text" className={styles.input} required value={payment.cardName}
                onChange={e => setPayment(p => ({...p, cardName: e.target.value.toUpperCase()}))} placeholder="MARCUS RASHFORD" />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="cardNumber" className={styles.label}>Card Number *</label>
              <input id="cardNumber" type="text" className={styles.input} required value={payment.cardNumber}
                onChange={e => setPayment(p => ({...p, cardNumber: formatCard(e.target.value)}))} placeholder="4242 4242 4242 4242" maxLength={19} />
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="expiry" className={styles.label}>Expiry *</label>
                <input id="expiry" type="text" className={styles.input} required value={payment.expiry}
                  onChange={e => setPayment(p => ({...p, expiry: formatExpiry(e.target.value)}))} placeholder="MM/YY" maxLength={5} />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="cvv" className={styles.label}>CVV *</label>
                <input id="cvv" type="text" className={styles.input} required value={payment.cvv}
                  onChange={e => setPayment(p => ({...p, cvv: e.target.value.replace(/\D/g,'').slice(0,4)}))} placeholder="•••" maxLength={4} />
              </div>
            </div>
            <div className={styles.btnRow}>
              <button type="button" className="btn-brutal-secondary" onClick={() => setStep(0)} disabled={loading}>← Back</button>
              <button type="submit" className={`btn-brutal ${styles.nextBtn}`} disabled={loading}>
                {loading ? 'PROCESSING...' : 'Place Order →'}
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: Confirmation */}
        {step === 2 && (
          <div className={styles.confirmation}>
            <div className={styles.confirmIcon}>✓</div>
            <h2 className={styles.confirmTitle}>ORDER CONFIRMED!</h2>
            <p className={styles.confirmMsg}>
              Thank you for your order. A confirmation has been sent to {shipping.email || 'your email'}.<br />
              Your gear is being packed and will be shipped within 1–2 business days.
            </p>
            <div className={styles.confirmBtns}>
              <Link to="/" className="btn-brutal">Back to Home</Link>
              <Link to="/shop" className="btn-brutal-secondary">Continue Shopping</Link>
            </div>
          </div>
        )}

        {/* Order Summary Sidebar */}
        {step < 2 && (
          <aside className={styles.summary} aria-label="Order summary">
            <h3 className={styles.summaryTitle}>YOUR ORDER</h3>
            {cartItems.map(item => (
              <div key={`${item.product.id}-${item.size}`} className={styles.summaryItem}>
                <img src={item.product.image} alt={item.product.name} className={styles.summaryImg} />
                <div className={styles.summaryInfo}>
                  <span className={styles.summaryName}>{item.product.name}</span>
                  <span className={styles.summaryMeta}>{item.size} · {item.color} · x{item.qty}</span>
                </div>
                <span className={styles.summaryPrice}>${(item.product.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
            <div className={styles.summaryDivider} />
            <div className={styles.summaryRow}><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className={styles.summaryRow}><span>Shipping</span><span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span></div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}><span>Total</span><span>${total.toFixed(2)}</span></div>
          </aside>
        )}
      </div>
    </main>
  );
}
