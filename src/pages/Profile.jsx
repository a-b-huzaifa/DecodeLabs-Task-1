import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiPackage, FiCalendar, FiClock, FiCheckCircle, FiTruck, FiAlertCircle, FiArrowRight } from 'react-icons/fi';
import styles from './Profile.module.css';

export default function Profile() {
  const { user, token, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/api/orders/my-orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(data.orders || []);
        } else {
          setError(data.message || 'Failed to fetch order history.');
        }
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Unable to connect to the server. Please check if backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [isAuthenticated, token, navigate]);

  if (!isAuthenticated || !user) {
    return null; // Redirecting via useEffect
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return <FiCheckCircle className={styles.statusIconDelivered} />;
      case 'Shipped':
        return <FiTruck className={styles.statusIconShipped} />;
      case 'Cancelled':
        return <FiAlertCircle className={styles.statusIconCancelled} />;
      case 'Processing':
      default:
        return <FiClock className={styles.statusIconProcessing} />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Delivered':
        return styles.statusDelivered;
      case 'Shipped':
        return styles.statusShipped;
      case 'Cancelled':
        return styles.statusCancelled;
      case 'Processing':
      default:
        return styles.statusProcessing;
    }
  };

  return (
    <main id="main-content" className={styles.page}>
      <div className="container">
        {/* Profile Header section */}
        <div className={`section-header ${styles.headerReveal}`}>
          <p className="section-subtitle">Athlete Hub</p>
          <h1 className="section-title">My Profile</h1>
        </div>

        <div className={styles.layout}>
          {/* Left Panel: Profile Info */}
          <section className={styles.profileCard} aria-labelledby="profile-info-heading">
            <h2 id="profile-info-heading" className="sr-only">Account Details</h2>
            <div className={styles.avatarLarge}>
              {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'KV'}
            </div>
            <div className={styles.profileInfo}>
              <div className={styles.infoGroup}>
                <span className={styles.infoLabel}>Name</span>
                <span className={styles.infoValue}>{user.name}</span>
              </div>
              <div className={styles.infoGroup}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>{user.email}</span>
              </div>
              <div className={styles.infoGroup}>
                <span className={styles.infoLabel}>Account Class</span>
                <span className={`${styles.badge} badge-lime`}>{user.role.toUpperCase()}</span>
              </div>
            </div>

            <button onClick={logout} className="btn-brutal-secondary w-full" style={{ marginTop: '2rem', width: '100%' }}>
              LOGOUT FROM VAULT
            </button>
          </section>

          {/* Right Panel: Order History */}
          <section className={styles.ordersSection} aria-labelledby="order-history-heading">
            <h2 id="order-history-heading" className={styles.ordersTitle}>
              <FiPackage /> Order History ({orders.length})
            </h2>

            {loading ? (
              <div className={styles.loaderContainer}>
                <div className={styles.loader}></div>
                <p>Retrieving your order records...</p>
              </div>
            ) : error ? (
              <div className={styles.errorBox}>
                <FiAlertCircle className={styles.errorIcon} />
                <div>
                  <h4>Vault Retrieval Error</h4>
                  <p>{error}</p>
                </div>
              </div>
            ) : orders.length === 0 ? (
              <div className={styles.emptyOrders}>
                <p>You haven't ordered any legendary gear yet!</p>
                <Link to="/shop" className="btn-brutal" style={{ marginTop: '1.5rem' }}>
                  Explore the Vault <FiArrowRight style={{ marginLeft: '0.5rem' }} />
                </Link>
              </div>
            ) : (
              <div className={styles.ordersList}>
                {orders.map((order) => (
                  <article key={order.orderId} className={styles.orderCard}>
                    {/* Card Header */}
                    <div className={styles.orderCardHeader}>
                      <div>
                        <span className={styles.orderId}>{order.orderId}</span>
                        <div className={styles.orderMeta}>
                          <span>
                            <FiCalendar /> {new Date(order.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                      <span className={`${styles.statusBadge} ${getStatusClass(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Card Items */}
                    <div className={styles.orderItems}>
                      {order.items.map((item, idx) => (
                        <div key={idx} className={styles.orderItemRow}>
                          <div className={styles.itemMain}>
                            <span className={styles.itemName}>{item.name}</span>
                            <span className={styles.itemSpecs}>
                              Size: {item.size} | Color: {item.color} | Qty: {item.qty}
                            </span>
                          </div>
                          <span className={styles.itemPrice}>
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Card Footer Summary */}
                    <div className={styles.orderCardFooter}>
                      <div className={styles.shippingSummary}>
                        <span>Deliver to: <strong>{order.shippingDetails.address}, {order.shippingDetails.city}</strong></span>
                      </div>
                      <div className={styles.orderTotal}>
                        <span>TOTAL PAID</span>
                        <strong>${order.pricing.total.toFixed(2)}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
