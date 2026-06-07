import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiShoppingCart, FiMenu, FiX, FiHeart, FiLogOut } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount, wishlist } = useCart();
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const getInitials = (name) => {
    if (!name) return 'KV';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const dynamicLinks = [...NAV_LINKS];
  if (isAuthenticated) {
    if (isAdmin) {
      dynamicLinks.push({ to: '/admin', label: 'Admin Panel' });
    } else {
      dynamicLinks.push({ to: '/profile', label: 'My Profile' });
    }
  }

  return (
    <>
      <a href="#main-content" className={styles.skipLink}>Skip to main content</a>
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} role="banner">
        <div className={styles.inner}>
          {/* Logo */}
          <Link to="/" className={styles.logo} aria-label="KickVault — Home">
            KICK<span>VAULT</span>
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {dynamicLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
                end={to === '/'}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className={styles.actions}>
            <Link to="/shop" className={styles.iconBtn} aria-label="Wishlist">
              <FiHeart />
              {wishlist.length > 0 && (
                <span className={styles.badge}>{wishlist.length}</span>
              )}
            </Link>
            <Link to="/cart" className={styles.iconBtn} aria-label={`Cart (${cartCount} items)`}>
              <FiShoppingCart />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </Link>

            {/* Desktop Auth Controls */}
            <div className={styles.desktopAuth}>
              {isAuthenticated ? (
                <div className={styles.userSection}>
                  <div className={styles.avatar} title={`Logged in as ${user.name}`}>
                    {getInitials(user.name)}
                  </div>
                  <button onClick={logout} className={styles.logoutBtn} aria-label="Log out">
                    <FiLogOut /> <span>LOGOUT</span>
                  </button>
                </div>
              ) : (
                <Link to="/login" className={styles.loginBtn} aria-label="Sign in">
                  LOGIN
                </Link>
              )}
            </div>

            <button
              className={styles.menuBtn}
              onClick={() => setMenuOpen(prev => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <nav
          id="mobile-menu"
          className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          ref={menuRef}
        >
          {dynamicLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.active : ''}`
              }
              onClick={() => setMenuOpen(false)}
              end={to === '/'}
            >
              {label}
            </NavLink>
          ))}
          
          <div className={styles.mobileControls}>
            <Link
              to="/cart"
              className={styles.mobileCartLink}
              onClick={() => setMenuOpen(false)}
            >
              <FiShoppingCart />
              Cart {cartCount > 0 && `(${cartCount})`}
            </Link>

            {/* Mobile Auth Row */}
            <div className={styles.mobileAuthRow}>
              {isAuthenticated ? (
                <div className={styles.mobileUserInfo}>
                  <div className={styles.mobileUserHeader}>
                    <div className={styles.avatar}>
                      {getInitials(user.name)}
                    </div>
                    <div className={styles.mobileUserDetails}>
                      <span className={styles.mobileUserName}>{user.name}</span>
                      <span className={styles.mobileUserEmail}>{user.email}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => { logout(); setMenuOpen(false); }} 
                    className={styles.mobileLogoutBtn}
                  >
                    <FiLogOut /> Log Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className={styles.mobileLoginBtn}
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
