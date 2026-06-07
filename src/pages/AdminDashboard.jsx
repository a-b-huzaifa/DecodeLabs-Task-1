import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiTrendingUp, FiDollarSign, FiPackage, FiUsers, FiEdit2, FiTrash2, FiPlus, FiX, FiRefreshCw, FiAlertTriangle, FiEye } from 'react-icons/fi';
import styles from './AdminDashboard.module.css';

const CATEGORIES = ['boots', 'jerseys', 'balls', 'accessories'];
const STATUSES = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

const DEFAULT_IMAGES = [
  { label: 'Adidas Predator Boot', value: '/images/boots_adidas_predator_1779502117404.png' },
  { label: 'Nike Mercurial Boot', value: '/images/boots_nike_mercurial_1779502131460.png' },
  { label: 'Puma Future Boot', value: '/images/boots_puma_future_1779502164442.png' },
  { label: 'New Balance Tekela Boot', value: '/images/boots_nb_tekela_1779502177821.png' },
  { label: 'Real Madrid Jersey', value: '/images/jersey_real_madrid_1779502534040.png' },
  { label: 'Manchester City Jersey', value: '/images/jersey_mancity_1779502550902.png' },
  { label: 'Brazil Jersey', value: '/images/jersey_brazil_1779502569055.png' },
  { label: 'PSG Jersey', value: '/images/jersey_psg_1779502587292.png' },
  { label: 'Champions League Ball', value: '/images/ball_ucl_1779502603655.png' },
  { label: 'Premier League Ball', value: '/images/ball_pl_1779502620541.png' },
  { label: 'Carbon Shin Guards', value: '/images/acc_shinguards_1779502638126.png' },
  { label: 'Goalkeeper Gloves', value: '/images/acc_gloves_1779502656435.png' }
];

export default function AdminDashboard() {
  const { token, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formError, setFormError] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('boots');
  const [image, setImage] = useState(DEFAULT_IMAGES[0].value);
  const [customImage, setCustomImage] = useState('');
  const [useCustomImage, setUseCustomImage] = useState(false);
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState('');
  const [colors, setColors] = useState('');
  
  // Specs fields
  const [spec1Name, setSpec1Name] = useState('Sizing');
  const [spec1Val, setSpec1Val] = useState('True to size');
  const [spec2Name, setSpec2Name] = useState('Surface');
  const [spec2Val, setSpec2Val] = useState('Firm Ground (FG)');
  const [spec3Name, setSpec3Name] = useState('Material');
  const [spec3Val, setSpec3Val] = useState('');

  // Selected Order Detail View
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Redirect if unauthorized
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (!isAdmin) {
      navigate('/profile');
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all orders
      const ordersRes = await fetch('http://localhost:5000/api/orders', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const ordersData = await ordersRes.json();

      // Fetch all products (limit=100 to get everything)
      const productsRes = await fetch('http://localhost:5000/api/products?limit=100');
      const productsData = await productsRes.json();

      if (ordersRes.ok && productsRes.ok) {
        setOrders(ordersData.orders || []);
        setProducts(productsData.products || []);
      } else {
        setError(ordersData.message || productsData.message || 'Failed to fetch vault administration data.');
      }
    } catch (err) {
      console.error(err);
      setError('Unable to link with admin database. Verify server status.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchData();
    }
  }, [isAuthenticated, isAdmin, fetchData]);

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  // Calculate Overview Stats
  const totalSales = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.pricing.total || 0), 0);
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.length;
  const uniqueUsersCount = new Set([
    'champion@kickvault.com',
    'admin@kickvault.com',
    ...orders.map(o => o.shippingDetails.email.toLowerCase())
  ]).size;

  // Open Form for Adding
  const handleAddClick = () => {
    setEditingProduct(null);
    setName('');
    setBrand('');
    setPrice('');
    setCategory('boots');
    setImage(DEFAULT_IMAGES[0].value);
    setCustomImage('');
    setUseCustomImage(false);
    setDescription('');
    setSizes('US 8, US 9, US 10, US 11');
    setColors('Core Black, Electric Lime');
    setSpec1Name('Sizing');
    setSpec1Val('True to size');
    setSpec2Name('Surface');
    setSpec2Val('Firm Ground (FG)');
    setSpec3Name('Material');
    setSpec3Val('100% Premium synthetic');
    setFormError(null);
    setShowForm(true);
  };

  // Open Form for Editing
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setName(product.name || '');
    setBrand(product.brand || '');
    setPrice(product.price || '');
    setCategory(product.category || 'boots');
    
    // Check if image is one of defaults
    const isDefault = DEFAULT_IMAGES.some(d => d.value === product.image);
    if (isDefault) {
      setImage(product.image);
      setCustomImage('');
      setUseCustomImage(false);
    } else {
      setImage('');
      setCustomImage(product.image || '');
      setUseCustomImage(true);
    }

    setDescription(product.description || '');
    setSizes(product.sizes ? product.sizes.join(', ') : '');
    setColors(product.colors ? product.colors.join(', ') : '');

    // Extract specs keys
    const specKeys = Object.keys(product.specs || {});
    setSpec1Name(specKeys[0] || 'Sizing');
    setSpec1Val(product.specs?.[specKeys[0]] || '');
    setSpec2Name(specKeys[1] || 'Surface');
    setSpec2Val(product.specs?.[specKeys[1]] || '');
    setSpec3Name(specKeys[2] || 'Material');
    setSpec3Val(product.specs?.[specKeys[2]] || '');

    setFormError(null);
    setShowForm(true);
  };

  // Delete Product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('WARNING: Are you sure you want to delete this product from the vault permanently?')) {
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
      } else {
        alert(data.message || 'Failed to delete product.');
      }
    } catch (err) {
      console.error(err);
      alert('Network failure deleting product.');
    }
  };

  // Update Order Status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (res.ok) {
        setOrders(prev => prev.map(o => o.orderId === orderId ? { ...o, status: newStatus } : o));
        if (selectedOrder?.orderId === orderId) {
          setSelectedOrder(prev => ({ ...prev, status: newStatus }));
        }
      } else {
        alert(data.message || 'Failed to update order status.');
      }
    } catch (err) {
      console.error(err);
      alert('Network failure updating order status.');
    }
  };

  // Handle Form Submit (Add/Edit)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    setFormLoading(true);

    // Validation
    if (!name.trim() || !brand.trim() || !price || !category) {
      setFormError('Name, Brand, Price and Category are required.');
      setFormLoading(false);
      return;
    }

    const finalImage = useCustomImage ? customImage.trim() : image;
    if (!finalImage) {
      setFormError('Please select or input a product image.');
      setFormLoading(false);
      return;
    }

    // Build specs object
    const finalSpecs = {};
    if (spec1Name.trim() && spec1Val.trim()) finalSpecs[spec1Name.trim()] = spec1Val.trim();
    if (spec2Name.trim() && spec2Val.trim()) finalSpecs[spec2Name.trim()] = spec2Val.trim();
    if (spec3Name.trim() && spec3Val.trim()) finalSpecs[spec3Name.trim()] = spec3Val.trim();

    // Parse array sizes and colors
    const finalSizes = sizes.split(',').map(s => s.trim()).filter(Boolean);
    const finalColors = colors.split(',').map(c => c.trim()).filter(Boolean);

    const payload = {
      name: name.trim(),
      brand: brand.trim(),
      price: parseFloat(price),
      category,
      image: finalImage,
      description: description.trim(),
      specs: finalSpecs,
      sizes: finalSizes,
      colors: finalColors
    };

    try {
      const url = editingProduct 
        ? `http://localhost:5000/api/products/${editingProduct.id}`
        : 'http://localhost:5000/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        if (editingProduct) {
          setProducts(prev => prev.map(p => p.id === editingProduct.id ? data : p));
        } else {
          setProducts(prev => [data, ...prev]);
        }
        setShowForm(false);
      } else {
        setFormError(data.message || 'Operation failed. Verify entries.');
      }
    } catch (err) {
      console.error(err);
      setFormError('Server validation failed or network was lost.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <main id="main-content" className={styles.page}>
      <div className="container">
        {/* Admin Dashboard header */}
        <div className={styles.adminHeader}>
          <div className={`section-header ${styles.noMargin}`}>
            <p className="section-subtitle">Staff Control Room</p>
            <h1 className="section-title">Admin Console</h1>
          </div>
          <button onClick={fetchData} className={`btn-brutal-secondary ${styles.syncBtn}`} aria-label="Sync Database">
            <FiRefreshCw /> <span>SYNC VAULT</span>
          </button>
        </div>

        {/* Dashboard Tabs */}
        <nav className={styles.tabs} aria-label="Dashboard views">
          <button 
            onClick={() => setActiveTab('overview')} 
            className={`${styles.tabLink} ${activeTab === 'overview' ? styles.activeTab : ''}`}
          >
            <FiTrendingUp /> OVERVIEW
          </button>
          <button 
            onClick={() => setActiveTab('products')} 
            className={`${styles.tabLink} ${activeTab === 'products' ? styles.activeTab : ''}`}
          >
            <FiPackage /> PRODUCTS ({products.length})
          </button>
          <button 
            onClick={() => setActiveTab('orders')} 
            className={`${styles.tabLink} ${activeTab === 'orders' ? styles.activeTab : ''}`}
          >
            <FiUsers /> ORDERS ({orders.length})
          </button>
        </nav>

        {loading ? (
          <div className={styles.loadingContainer}>
            <div className={styles.loader}></div>
            <p>Accessing the vault secure systems...</p>
          </div>
        ) : error ? (
          <div className={styles.errorBox}>
            <FiAlertTriangle className={styles.errorIcon} />
            <div>
              <h4>Administrative Access Error</h4>
              <p>{error}</p>
              <button onClick={fetchData} className="btn-brutal" style={{ marginTop: '1rem' }}>RETRY CONNECTION</button>
            </div>
          </div>
        ) : (
          <>
            {/* ── TAB 1: OVERVIEW ── */}
            {activeTab === 'overview' && (
              <section className={styles.overviewGrid} aria-label="System Metrics">
                <article className={styles.statCard}>
                  <div className={styles.statIconWrapper} style={{ backgroundColor: 'rgba(200, 241, 53, 0.15)', color: 'var(--clr-lime)' }}>
                    <FiDollarSign />
                  </div>
                  <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Total Sales Revenue</span>
                    <strong className={styles.statValue}>${totalSales.toFixed(2)}</strong>
                  </div>
                </article>

                <article className={styles.statCard}>
                  <div className={styles.statIconWrapper} style={{ backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
                    <FiPackage />
                  </div>
                  <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Total Orders Handled</span>
                    <strong className={styles.statValue}>{totalOrdersCount}</strong>
                  </div>
                </article>

                <article className={styles.statCard}>
                  <div className={styles.statIconWrapper} style={{ backgroundColor: 'rgba(236, 72, 153, 0.15)', color: '#ec4899' }}>
                    <FiUsers />
                  </div>
                  <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Unique Vault Athletes</span>
                    <strong className={styles.statValue}>{uniqueUsersCount}</strong>
                  </div>
                </article>

                <article className={styles.statCard}>
                  <div className={styles.statIconWrapper} style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                    <FiTrendingUp />
                  </div>
                  <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Products in Catalog</span>
                    <strong className={styles.statValue}>{totalProductsCount}</strong>
                  </div>
                </article>
              </section>
            )}

            {/* ── TAB 2: PRODUCTS ── */}
            {activeTab === 'products' && (
              <section aria-label="Manage Products">
                <div className={styles.tableHeaderRow}>
                  <h3>Product Catalog</h3>
                  <button onClick={handleAddClick} className="btn-brutal">
                    <FiPlus /> ADD NEW PRODUCT
                  </button>
                </div>

                <div className={styles.tableResponsive}>
                  <table className={styles.brutalTable}>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Preview</th>
                        <th>Product Details</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product.id}>
                          <td><strong>#{product.id}</strong></td>
                          <td>
                            <div className={styles.tableImageContainer}>
                              <img src={product.image} alt={product.name} onError={(e) => { e.target.src = '/images/hero_stadium_1779502088670.png'; }} />
                            </div>
                          </td>
                          <td>
                            <div className={styles.tableName}>{product.name}</div>
                            <div className={styles.tableBrand}>{product.brand}</div>
                          </td>
                          <td><span className={`${styles.tableBadge} badge-lime`}>{product.category.toUpperCase()}</span></td>
                          <td><strong className={styles.tablePrice}>${product.price.toFixed(2)}</strong></td>
                          <td>
                            <div className={styles.actionButtons}>
                              <button onClick={() => handleEditClick(product)} className={styles.editBtn} aria-label="Edit Product">
                                <FiEdit2 />
                              </button>
                              <button onClick={() => handleDeleteProduct(product.id)} className={styles.deleteBtn} aria-label="Delete Product">
                                <FiTrash2 />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* ── TAB 3: ORDERS ── */}
            {activeTab === 'orders' && (
              <section aria-label="Manage Orders">
                <h3>Customer Orders Log</h3>
                <div className={styles.tableResponsive} style={{ marginTop: '1.5rem' }}>
                  <table className={styles.brutalTable}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items Count</th>
                        <th>Total Paid</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order.orderId}>
                          <td><strong>{order.orderId}</strong></td>
                          <td>
                            <div className={styles.orderEmail}>{order.shippingDetails.name}</div>
                            <div className={styles.orderSubEmail}>{order.shippingDetails.email}</div>
                          </td>
                          <td>{order.items.reduce((sum, i) => sum + i.qty, 0)} items</td>
                          <td><strong className={styles.tablePrice}>${order.pricing.total.toFixed(2)}</strong></td>
                          <td>
                            <select 
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                              className={`${styles.statusSelect} ${
                                order.status === 'Delivered' ? styles.selDelivered :
                                order.status === 'Shipped' ? styles.selShipped :
                                order.status === 'Cancelled' ? styles.selCancelled :
                                styles.selProcessing
                              }`}
                            >
                              {STATUSES.map(st => (
                                <option key={st} value={st}>{st.toUpperCase()}</option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <button 
                              onClick={() => setSelectedOrder(order)} 
                              className={`btn-brutal-secondary ${styles.viewBtn}`}
                              aria-label="View Full Order Info"
                            >
                              <FiEye /> View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        )}

        {/* ── PRODUCT MODAL DRAWER ── */}
        {showForm && (
          <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-labelledby="form-title">
            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <h2 id="form-title">{editingProduct ? 'EDIT PRODUCT' : 'ADD NEW PRODUCT'}</h2>
                <button onClick={() => setShowForm(false)} className={styles.closeBtn} aria-label="Close form">
                  <FiX />
                </button>
              </div>

              {formError && (
                <div className={styles.modalError}>
                  <FiAlertTriangle /> {formError}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className={styles.modalForm}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>PRODUCT NAME *</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={e => setName(e.target.value)} 
                      placeholder="e.g. Adidas Predator Elite"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>BRAND *</label>
                    <input 
                      type="text" 
                      value={brand} 
                      onChange={e => setBrand(e.target.value)} 
                      placeholder="e.g. Adidas"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>PRICE ($) *</label>
                    <input 
                      type="number" 
                      value={price} 
                      onChange={e => setPrice(e.target.value)} 
                      placeholder="e.g. 250"
                      min="0.01" 
                      step="0.01"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>CATEGORY *</label>
                    <select value={category} onChange={e => setCategory(e.target.value)} required>
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>IMAGE URL *</label>
                  <div className={styles.imageSelectorContainer}>
                    <label className={styles.radioLabel}>
                      <input 
                        type="radio" 
                        checked={!useCustomImage} 
                        onChange={() => setUseCustomImage(false)} 
                      />
                      Select Preset Asset
                    </label>
                    <label className={styles.radioLabel}>
                      <input 
                        type="radio" 
                        checked={useCustomImage} 
                        onChange={() => setUseCustomImage(true)} 
                      />
                      Custom Path/URL
                    </label>
                  </div>

                  {!useCustomImage ? (
                    <select value={image} onChange={e => setImage(e.target.value)}>
                      {DEFAULT_IMAGES.map(img => (
                        <option key={img.value} value={img.value}>{img.label}</option>
                      ))}
                    </select>
                  ) : (
                    <input 
                      type="text" 
                      value={customImage} 
                      onChange={e => setCustomImage(e.target.value)} 
                      placeholder="e.g. /images/custom_boot.png"
                      required={useCustomImage}
                    />
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>DESCRIPTION</label>
                  <textarea 
                    value={description} 
                    onChange={e => setDescription(e.target.value)} 
                    placeholder="Provide description of product features..."
                    rows="3"
                  />
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>AVAILABLE SIZES (comma separated)</label>
                    <input 
                      type="text" 
                      value={sizes} 
                      onChange={e => setSizes(e.target.value)} 
                      placeholder="e.g. US 8, US 9, US 10"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>COLORS (comma separated)</label>
                    <input 
                      type="text" 
                      value={colors} 
                      onChange={e => setColors(e.target.value)} 
                      placeholder="e.g. Pitch Black, Lime Green"
                    />
                  </div>
                </div>

                <div className={styles.specsHeader}>SPECIFICATIONS</div>
                <div className={styles.specsFormGrid}>
                  <div className={styles.specRow}>
                    <input type="text" value={spec1Name} onChange={e => setSpec1Name(e.target.value)} placeholder="Spec Label 1" />
                    <input type="text" value={spec1Val} onChange={e => setSpec1Val(e.target.value)} placeholder="Value" />
                  </div>
                  <div className={styles.specRow}>
                    <input type="text" value={spec2Name} onChange={e => setSpec2Name(e.target.value)} placeholder="Spec Label 2" />
                    <input type="text" value={spec2Val} onChange={e => setSpec2Val(e.target.value)} placeholder="Value" />
                  </div>
                  <div className={styles.specRow}>
                    <input type="text" value={spec3Name} onChange={e => setSpec3Name(e.target.value)} placeholder="Spec Label 3 (Optional)" />
                    <input type="text" value={spec3Val} onChange={e => setSpec3Val(e.target.value)} placeholder="Value" />
                  </div>
                </div>

                <div className={styles.formActions}>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-brutal-secondary">
                    CANCEL
                  </button>
                  <button type="submit" className="btn-brutal-dark" disabled={formLoading}>
                    {formLoading ? 'SAVING...' : 'SAVE PRODUCT'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ── ORDER DETAILS DIALOG MODAL ── */}
        {selectedOrder && (
          <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-labelledby="order-detail-title">
            <div className={styles.modalContent} style={{ maxWidth: '600px' }}>
              <div className={styles.modalHeader}>
                <h2 id="order-detail-title">ORDER: {selectedOrder.orderId}</h2>
                <button onClick={() => setSelectedOrder(null)} className={styles.closeBtn} aria-label="Close order details">
                  <FiX />
                </button>
              </div>

              <div className={styles.orderDetailsBody}>
                <div className={styles.orderInfoBlock}>
                  <div className={styles.infoRow}>
                    <span>Order Date:</span>
                    <strong>{new Date(selectedOrder.createdAt).toLocaleString()}</strong>
                  </div>
                  <div className={styles.infoRow}>
                    <span>Current Status:</span>
                    <span className={`${styles.statusBadgeInline} ${
                      selectedOrder.status === 'Delivered' ? styles.statusDelivered :
                      selectedOrder.status === 'Shipped' ? styles.statusShipped :
                      selectedOrder.status === 'Cancelled' ? styles.statusCancelled :
                      styles.statusProcessing
                    }`}>
                      {selectedOrder.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className={styles.detailDivider}>SHIPPING ADDRESS</div>
                <div className={styles.shippingDetailContent}>
                  <strong>{selectedOrder.shippingDetails.name}</strong><br />
                  {selectedOrder.shippingDetails.address}<br />
                  {selectedOrder.shippingDetails.city}, {selectedOrder.shippingDetails.postalCode}<br />
                  {selectedOrder.shippingDetails.country}<br />
                  Email: {selectedOrder.shippingDetails.email}
                </div>

                <div className={styles.detailDivider}>ITEMS PURCHASED</div>
                <div className={styles.orderItemsList}>
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className={styles.orderItemDetailRow}>
                      <div>
                        <strong>{item.name}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--clr-mist)', marginTop: '0.15rem' }}>
                          Size: {item.size} | Color: {item.color} | Qty: {item.qty}
                        </div>
                      </div>
                      <span className={styles.itemDetailPrice}>${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.pricingDetailSection}>
                  <div className={styles.pricingRow}>
                    <span>Subtotal:</span>
                    <span>${selectedOrder.pricing.subtotal.toFixed(2)}</span>
                  </div>
                  <div className={styles.pricingRow}>
                    <span>Shipping:</span>
                    <span>${selectedOrder.pricing.shipping === 0 ? 'FREE' : `$${selectedOrder.pricing.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className={`${styles.pricingRow} ${styles.grandTotal}`}>
                    <span>GRAND TOTAL:</span>
                    <strong>${selectedOrder.pricing.total.toFixed(2)}</strong>
                  </div>
                </div>

                <div className={styles.detailDivider}>MANAGE STATUS</div>
                <div className={styles.statusActionRow}>
                  {STATUSES.map(st => (
                    <button 
                      key={st}
                      disabled={selectedOrder.status === st}
                      onClick={() => handleStatusChange(selectedOrder.orderId, st)}
                      className={selectedOrder.status === st ? 'btn-brutal-dark' : 'btn-brutal-secondary'}
                      style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flex: 1 }}
                    >
                      {st.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.modalActions}>
                <button onClick={() => setSelectedOrder(null)} className="btn-brutal" style={{ width: '100%' }}>
                  CLOSE DETAILS
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
