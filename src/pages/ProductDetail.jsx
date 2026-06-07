import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './ProductDetail.module.css';

const TABS = ['Description', 'Specs', 'Size Guide', 'Reviews'];

export default function ProductDetail() {
  useScrollReveal();
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useCart();

  const product = products.find(p => p.id === Number(id));
  const related = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <main id="main-content" className={styles.notFound}>
        <h1>Product Not Found</h1>
        <Link to="/shop" className="btn-brutal">← Back to Shop</Link>
      </main>
    );
  }

  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select a size and color.');
      return;
    }
    addToCart(product, selectedSize, selectedColor, qty);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const renderStars = (rating) => {
    const stars = [];
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) stars.push(<FaStar key={`f${i}`} className={styles.starIcon} />);
    if (half) stars.push(<FaStarHalfAlt key="h" className={styles.starIcon} />);
    return stars;
  };

  return (
    <main id="main-content" className={styles.page}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <button className={styles.backBtn} onClick={() => navigate(-1)} aria-label="Go back">
            <FiArrowLeft /> Back
          </button>
          <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
          <Link to="/shop" className={styles.breadcrumbLink}>Shop</Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
          <span className={styles.breadcrumbCurrent}>{product.name}</span>
        </nav>

        <div className={styles.grid}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <img src={product.image} alt={product.name} className={styles.productImage} />
            </div>
            {product.newArrival && <span className={styles.badge}>NEW</span>}
          </div>

          {/* Info Panel */}
          <div className={styles.info}>
            <span className={styles.brand}>{product.brand}</span>
            <h1 className={styles.name}>{product.name}</h1>

            <div className={styles.ratingRow}>
              <div className={styles.stars} aria-label={`Rating: ${product.rating} out of 5`}>
                {renderStars(product.rating)}
              </div>
              <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
              <span className={styles.reviewCount}>({product.reviews.length} reviews)</span>
            </div>

            <p className={styles.price}>${product.price}</p>

            {/* Size Selector */}
            <div className={styles.selectorSection}>
              <h3 className={styles.selectorLabel}>Size</h3>
              <div className={styles.sizeGrid} role="group" aria-label="Select size">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.selected : ''}`}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Picker */}
            <div className={styles.selectorSection}>
              <h3 className={styles.selectorLabel}>
                Color {selectedColor && <span className={styles.selectedValue}>— {selectedColor}</span>}
              </h3>
              <div className={styles.colorRow} role="group" aria-label="Select color">
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`${styles.colorBtn} ${selectedColor === color ? styles.colorSelected : ''}`}
                    onClick={() => setSelectedColor(color)}
                    aria-label={color}
                    aria-pressed={selectedColor === color}
                    title={color}
                  >
                    {color.charAt(0)}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className={styles.selectorSection}>
              <h3 className={styles.selectorLabel}>Quantity</h3>
              <div className={styles.qtyRow}>
                <button className={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                <span className={styles.qtyValue} aria-live="polite">{qty}</span>
                <button className={styles.qtyBtn} onClick={() => setQty(q => q + 1)} aria-label="Increase quantity">+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className={styles.ctas}>
              <button
                className={`btn-brutal ${styles.addToCartBtn} ${addedToCart ? styles.added : ''}`}
                onClick={handleAddToCart}
                aria-label="Add to cart"
              >
                <FiShoppingCart />
                {addedToCart ? 'ADDED TO CART ✓' : 'ADD TO CART'}
              </button>
              <button
                className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isWishlisted}
              >
                {isWishlisted ? <FaHeart /> : <FiHeart />}
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <div className={styles.tabNav} role="tablist">
            {TABS.map(tab => (
              <button
                key={tab}
                role="tab"
                className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab)}
                aria-selected={activeTab === tab}
                id={`tab-${tab.replace(' ', '-').toLowerCase()}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={styles.tabContent} role="tabpanel" aria-labelledby={`tab-${activeTab.replace(' ', '-').toLowerCase()}`}>
            {activeTab === 'Description' && (
              <p className={styles.description}>{product.description}</p>
            )}
            {activeTab === 'Specs' && (
              <ul className={styles.specList}>
                {Object.entries(product.specs).map(([key, val]) => (
                  <li key={key} className={styles.specItem}>
                    <span className={styles.specKey}>{key}</span>
                    <span className={styles.specVal}>{val}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'Size Guide' && (
              <div className={styles.sizeGuide}>
                <p>All sizes follow standard international sizing. If you're between sizes, we recommend sizing up for a comfortable fit. Contact us for custom fitting advice.</p>
                <table className={styles.sizeTable}>
                  <thead>
                    <tr>
                      <th>US Size</th><th>EU Size</th><th>UK Size</th><th>CM</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>US 7</td><td>EU 40</td><td>UK 6</td><td>25 cm</td></tr>
                    <tr><td>US 8</td><td>EU 41</td><td>UK 7</td><td>26 cm</td></tr>
                    <tr><td>US 9</td><td>EU 42.5</td><td>UK 8</td><td>27 cm</td></tr>
                    <tr><td>US 10</td><td>EU 44</td><td>UK 9</td><td>28 cm</td></tr>
                    <tr><td>US 11</td><td>EU 45</td><td>UK 10</td><td>29 cm</td></tr>
                    <tr><td>US 12</td><td>EU 46.5</td><td>UK 11</td><td>30 cm</td></tr>
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div className={styles.reviews}>
                {product.reviews.map((r, i) => (
                  <div key={i} className={styles.review}>
                    <div className={styles.reviewHeader}>
                      <strong className={styles.reviewer}>{r.user}</strong>
                      <div className={styles.reviewStars} aria-label={`${r.rating} stars`}>
                        {Array.from({ length: r.rating }, (_, j) => <FaStar key={j} />)}
                      </div>
                    </div>
                    <p className={styles.reviewText}>{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="related-heading">
            <div className="section-header">
              <p className="section-subtitle">You Might Also Like</p>
              <h2 className="section-title" id="related-heading">Related Products</h2>
            </div>
            <div className={`grid grid-${Math.min(related.length, 4)}`}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
