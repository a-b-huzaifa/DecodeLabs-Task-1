import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useScrollReveal from '../hooks/useScrollReveal';
import { FiMail, FiLock, FiAlertTriangle, FiArrowRight } from 'react-icons/fi';
import styles from './Login.module.css';

export default function Login() {
  useScrollReveal();
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already authenticated
  const from = location.state?.from?.pathname || '/';
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await login(email, password);
      // AuthProvider triggers state update, useEffect will redirect
    } catch (err) {
      setError(err.message || 'Failed to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className={styles.page}>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.authBox} reveal reveal-scale`}>
          <div className={styles.header}>
            <span className={styles.badge}>CHAMPIONS CLUB</span>
            <h1 className={styles.title}>SIGN IN</h1>
            <p className={styles.subtitle}>Unlock exclusive drops & manage your orders</p>
          </div>

          {error && (
            <div className={styles.errorAlert} role="alert">
              <FiAlertTriangle className={styles.errorIcon} />
              <span>{error}</span>
            </div>
          )}

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {/* Email Field */}
            <div className={styles.fieldGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
              <div className={styles.inputWrapper}>
                <FiMail className={styles.inputIcon} />
                <input
                  type="email"
                  id="email"
                  className={styles.input}
                  placeholder="champion@kickvault.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className={styles.fieldGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="password" className={styles.label}>
                  Password
                </label>
              </div>
              <div className={styles.inputWrapper}>
                <FiLock className={styles.inputIcon} />
                <input
                  type="password"
                  id="password"
                  className={styles.input}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`btn-brutal ${styles.submitBtn}`}
              disabled={loading}
            >
              {loading ? 'SIGNING IN...' : 'ACCESS THE VAULT'} <FiArrowRight />
            </button>
          </form>

          {/* Prompt */}
          <div className={styles.prompt}>
            Don't have an account?{' '}
            <Link to="/register" className={styles.link}>
              Register here
            </Link>
          </div>

          {/* Hint Card */}
          <div className={styles.hintCard}>
            <strong>Quick Access Hint:</strong>
            <p>Email: <code>champion@kickvault.com</code></p>
            <p>Password: <code>password123</code></p>
          </div>
        </div>
      </div>
    </main>
  );
}
