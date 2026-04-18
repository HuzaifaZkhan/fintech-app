import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { transformToFinancialProduct } from '../utils/transformData';
import './Home.css';

function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Could not fetch products');
        return res.json();
      })
      .then(data => {
        const transformed = data.map(transformToFinancialProduct);
        setAllProducts(transformed);

        // pick featured: best return from each category (dynamic, not hardcoded)
        const categories = ['savings', 'investment', 'insurance', 'crypto'];
        const picks = categories.map(cat => {
          const inCat = transformed.filter(p => p.category === cat);
          return inCat.sort((a, b) => b.expectedReturn - a.expectedReturn)[0];
        }).filter(Boolean);

        setFeatured(picks.slice(0, 4));
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load products. Please try again.');
        setLoading(false);
      });
  }, []);

  const categories = [
    { key: 'savings', label: 'Savings', icon: '🏦', desc: 'Low risk, stable returns' },
    { key: 'investment', label: 'Investment', icon: '📈', desc: 'Medium risk, growth focus' },
    { key: 'insurance', label: 'Insurance', icon: '🛡️', desc: 'Protection + returns' },
    { key: 'crypto', label: 'Crypto', icon: '₿', desc: 'High risk, high reward' }
  ];

  const stats = [
    { label: 'Total Products', value: allProducts.length || 20 },
    { label: 'Categories', value: 4 },
    { label: 'Max Return', value: allProducts.length ? Math.max(...allProducts.map(p => p.expectedReturn)).toFixed(1) + '%' : '25%' },
    { label: 'Min Investment', value: 'PKR 1,000' }
  ];

  return (
    <div className="home-page page-fade">
      {/* hero section */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-badge">Pakistan's FinTech Discovery Platform</div>
          <h1 className="hero-title">
            Discover the Right <br />
            <span className="gold-text">Financial Products</span><br />
            For Your Goals
          </h1>
          <p className="hero-sub">
            Explore savings accounts, investment funds, insurance plans and crypto assets —
            all matched to your personal risk profile and financial goals.
          </p>
          <div className="hero-actions">
            <Link to="/profile" className="btn-primary hero-btn">Create My Profile</Link>
            <Link to="/products" className="btn-secondary hero-btn">Browse Products</Link>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="deco-ring ring-1"></div>
          <div className="deco-ring ring-2"></div>
          <div className="deco-ring ring-3"></div>
        </div>
      </section>

      {/* stats */}
      <section className="stats-bar">
        <div className="page-container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-num">{s.value}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="page-container">
        {/* categories */}
        <section className="categories-section">
          <h2 className="section-title">Browse by Category</h2>
          <div className="categories-grid">
            {categories.map(cat => (
              <button
                key={cat.key}
                className="category-card"
                onClick={() => navigate(`/products?category=${cat.key}`)}
              >
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-label">{cat.label}</span>
                <span className="cat-desc">{cat.desc}</span>
              </button>
            ))}
          </div>
        </section>

        {/* featured products */}
        <section className="featured-section">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-sub">Top performing product from each category</p>

          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <span>Loading products...</span>
            </div>
          )}

          {error && <p style={{ color: 'var(--risk-high)', padding: '20px' }}>{error}</p>}

          {!loading && !error && (
            <div className="products-grid">
              {featured.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-card">
            <div className="cta-text">
              <h2>Get Personalized Recommendations</h2>
              <p>Fill in your financial profile and let our system match you with the most suitable products based on your risk tolerance, investment horizon, and budget.</p>
            </div>
            <Link to="/profile" className="btn-primary cta-btn">
              Start Your Profile →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
