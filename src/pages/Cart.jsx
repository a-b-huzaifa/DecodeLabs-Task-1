import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../data/products';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './Cart.module.css';

export default function Cart() {
  useScrollReveal();
  const { cartItems, removeFromCart, updateQty, cartTotal, clearCart } = useCart();

  const recommended = products.filter(p => !cartItems.some(ci => ci.product.id === p.id)).slice(0, 4);

  if (cartItems.length === 0) {
    return (
      <main id="main-content" className={styles.empty}>
        <div className="container">
          <div className={styles.emptyInner}>
            <FiShoppingBag className={styles.emptyIcon} />
            <h1 className={styles.emptyTitle}>YOUR CART IS EMPTY</h1>
            <p>Add some gear to get started.</p>
            <Link to="/shop" className="btn-brutal">Start Shopping <FiArrowRight /></Link>
          </div>
        </div>
      </main>
    );
  }

  const shipping = cartTotal >= 100 ? 0 : 9.99;
  const total = cartTotal + shipping;

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-subtitle">{cartItems.reduce((a, i) => a + i.qty, 0)} Items</p>
          <h1 className={styles.pageTitle}>YOUR CART</h1>
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        {/* Cart Items */}
        <div className={styles.items}>
          <div className={styles.itemsHeader}>
            <span>Product</span>
            <span>Qty</span>
            <span>Price</span>
          </div>
          {cartItems.map((item) => (
            <div key={`${item.product.id}-${item.size}-${item.color}`} className={styles.item}>
              <div className={styles.itemProduct}>
                <Link to={`/shop/${item.product.id}`}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className={styles.itemImg}
                  />
                </Link>
                <div className={styles.itemInfo}>
                  <span className={styles.itemBrand}>{item.product.brand}</span>
                  <Link to={`/shop/${item.product.id}`} className={styles.itemName}>
                    {item.product.name}
                  </Link>
                  <div className={styles.itemMeta}>
                    <span className={styles.metaTag}>Size: {item.size}</span>
                    <span className={styles.metaTag}>Color: {item.color}</span>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                    aria-label={`Remove ${item.product.name} from cart`}
                  >
                    <FiTrash2 /> Remove
                  </button>
                </div>
              </div>

              <div className={styles.itemQty}>
                <button
                  className={styles.qtyBtn}
                  onClick={() => updateQty(item.product.id, item.size, item.color, item.qty - 1)}
                  aria-label="Decrease quantity"
                >−</button>
                <span className={styles.qtyVal} aria-live="polite">{item.qty}</span>
                <button
                  className={styles.qtyBtn}
                  onClick={() => updateQty(item.product.id, item.size, item.color, item.qty + 1)}
                  aria-label="Increase quantity"
                >+</button>
              </div>

              <span className={styles.itemPrice}>${(item.product.price * item.qty).toFixed(2)}</span>
            </div>
          ))}

          <div className={styles.clearRow}>
            <button className="btn-brutal-secondary" onClick={clearCart} aria-label="Clear all items from cart">
              <FiTrash2 /> Clear Cart
            </button>
            <Link to="/shop" className="btn-brutal-secondary">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <aside className={styles.summary} aria-label="Order summary">
          <h2 className={styles.summaryTitle}>ORDER SUMMARY</h2>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className={styles.free}>FREE</span> : `$${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <p className={styles.shippingNote}>Add ${(100 - cartTotal).toFixed(2)} more for free shipping</p>
          )}
          <div className={styles.summaryDivider} />
          <div className={`${styles.summaryRow} ${styles.totalRow}`}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className={`btn-brutal ${styles.checkoutBtn}`}
            aria-label="Proceed to checkout"
          >
            Checkout <FiArrowRight />
          </Link>

          <p className={styles.secureBadge}>🔒 Secure checkout · Free returns</p>
        </aside>
      </div>

      {/* Recommendations */}
      {recommended.length > 0 && (
        <section className={`container ${styles.recommendations}`} aria-labelledby="recs-heading">
          <div className="section-header reveal reveal-up">
            <p className="section-subtitle">Complete Your Kit</p>
            <h2 className="section-title" id="recs-heading">You Might Also Like</h2>
          </div>
          <div className="grid grid-4">
            {recommended.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </main>
  );
}
