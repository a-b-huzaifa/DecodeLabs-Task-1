import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart, FaStar } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, className = '' }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0], 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link
      to={`/shop/${product.id}`}
      className={`${styles.card} ${className}`}
      aria-label={`View ${product.name}`}
    >
      <div className={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        <div className={styles.overlay}>
          <button
            className={styles.quickAdd}
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to cart`}
          >
            <FiShoppingCart />
            <span>Quick Add</span>
          </button>
        </div>
        <button
          className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
          onClick={handleWishlist}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
        >
          {isWishlisted ? <FaHeart /> : <FiHeart />}
        </button>
        {product.newArrival && (
          <span className={styles.badgeNew}>NEW</span>
        )}
        {product.featured && !product.newArrival && (
          <span className={styles.badgeFeatured}>FEATURED</span>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.brand}>{product.brand}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.bottom}>
          <div className={styles.rating}>
            <FaStar className={styles.star} />
            <span>{product.rating.toFixed(1)}</span>
          </div>
          <span className={styles.price}>${product.price}</span>
        </div>
      </div>
    </Link>
  );
}
