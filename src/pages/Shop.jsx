import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiGrid, FiList, FiX, FiChevronDown } from 'react-icons/fi';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../data/products';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './Shop.module.css';

const CATEGORIES = ['all', 'boots', 'jerseys', 'balls', 'accessories'];
const BRANDS = [...new Set(products.map(p => p.brand))];
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'new', label: 'New Arrivals' },
];
const PAGE_SIZE = 8;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = (searchParams.get('category') || 'all').toLowerCase();
  const [brand, setBrand] = useState('all');
  const [sort, setSort] = useState('featured');
  const [gridView, setGridView] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  useScrollReveal([category, brand, searchQuery, sort, page]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== 'all') result = result.filter(p => p.category === category);
    if (brand !== 'all') result = result.filter(p => p.brand === brand);
    if (searchQuery) result = result.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (searchParams.get('new') === 'true') result = result.filter(p => p.newArrival);
    if (searchParams.get('featured') === 'true') result = result.filter(p => p.featured);

    switch (sort) {
      case 'price-asc':  return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating':     return result.sort((a, b) => b.rating - a.rating);
      case 'new':        return result.filter(p => p.newArrival).concat(result.filter(p => !p.newArrival));
      default:           return result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [category, brand, sort, searchQuery, searchParams]);

  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  const clearFilters = () => {
    setBrand('all');
    setSearchQuery('');
    setSort('featured');
    setPage(1);
    setSearchParams({});
  };

  return (
    <main id="main-content" className={styles.page}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-subtitle">All Products</p>
          <h1 className={styles.pageTitle}>THE VAULT</h1>
          <p className={styles.pageCount}>{filtered.length} products</p>
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        {/* Sidebar */}
        <aside
          className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}
          aria-label="Product filters"
        >
          <div className={styles.sidebarHeader}>
            <span className={styles.sidebarTitle}>FILTERS</span>
            <button
              className={styles.sidebarClose}
              onClick={() => setSidebarOpen(false)}
              aria-label="Close filters"
            >
              <FiX />
            </button>
          </div>

          {/* Category */}
          <div className={styles.filterGroup}>
            <h3 className={styles.filterLabel}>Category</h3>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${category === cat ? styles.filterActive : ''}`}
                onClick={() => {
                  const params = {};
                  for (const [key, value] of searchParams.entries()) {
                    params[key] = value;
                  }
                  if (cat === 'all') {
                    delete params.category;
                  } else {
                    params.category = cat;
                  }
                  setSearchParams(params);
                  setPage(1);
                }}
                aria-pressed={category === cat}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Brand */}
          <div className={styles.filterGroup}>
            <h3 className={styles.filterLabel}>Brand</h3>
            <button
              className={`${styles.filterBtn} ${brand === 'all' ? styles.filterActive : ''}`}
              onClick={() => { setBrand('all'); setPage(1); }}
              aria-pressed={brand === 'all'}
            >
              All Brands
            </button>
            {BRANDS.map(b => (
              <button
                key={b}
                className={`${styles.filterBtn} ${brand === b ? styles.filterActive : ''}`}
                onClick={() => { setBrand(b); setPage(1); }}
                aria-pressed={brand === b}
              >
                {b}
              </button>
            ))}
          </div>

          <button className={`btn-brutal-secondary ${styles.clearBtn}`} onClick={clearFilters}>
            Clear All Filters
          </button>
        </aside>

        {/* Main content */}
        <div className={styles.main}>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <button
                className={styles.filterToggle}
                onClick={() => setSidebarOpen(true)}
                aria-label="Open filters"
                aria-expanded={sidebarOpen}
              >
                <FiFilter /> Filters
              </button>
              <input
                type="search"
                placeholder="Search products..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                aria-label="Search products"
              />
            </div>
            <div className={styles.toolbarRight}>
              <div className={styles.sortWrapper}>
                <FiChevronDown className={styles.sortIcon} />
                <select
                  className={styles.sortSelect}
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <button
                className={`${styles.viewBtn} ${gridView ? styles.viewActive : ''}`}
                onClick={() => setGridView(true)}
                aria-label="Grid view"
                aria-pressed={gridView}
              >
                <FiGrid />
              </button>
              <button
                className={`${styles.viewBtn} ${!gridView ? styles.viewActive : ''}`}
                onClick={() => setGridView(false)}
                aria-label="List view"
                aria-pressed={!gridView}
              >
                <FiList />
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {paginated.length === 0 ? (
            <div className={styles.empty}>
              <p>No products match your filters.</p>
              <button className="btn-brutal" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className={gridView ? `grid grid-3 ${styles.productGrid}` : styles.listView}>
              {paginated.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  className={`reveal reveal-up delay-${(i % 3) + 1}`}
                />
              ))}
            </div>
          )}

          {/* Load More */}
          {hasMore && (
            <div className={styles.loadMore}>
              <button
                className="btn-brutal"
                onClick={() => setPage(p => p + 1)}
              >
                Load More ({filtered.length - paginated.length} remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div
          className={styles.sidebarOverlay}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </main>
  );
}
