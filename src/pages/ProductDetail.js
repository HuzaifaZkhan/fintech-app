import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import RiskBadge from '../components/RiskBadge';
import { transformToFinancialProduct, formatPKR, getLabel } from '../utils/transformData';
import { generateDecisionInsight, calculateProjection } from '../utils/recommendations';
import { usePortfolio } from '../context/PortfolioContext';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // return calculator state
  const [investAmount, setInvestAmount] = useState('');
  const [projections, setProjections] = useState([]);

  // portfolio
  const { addToPortfolio, isInPortfolio } = usePortfolio();
  const [portfolioAmount, setPortfolioAmount] = useState('');
  const [showAmtInput, setShowAmtInput] = useState(false);
  const [addedMsg, setAddedMsg] = useState('');
  const [addErr, setAddErr] = useState('');

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('not found');
        return res.json();
      })
      .then(data => {
        if (!data || !data.id) { setNotFound(true); setLoading(false); return; }
        setProduct(transformToFinancialProduct(data));
        setLoading(false);
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [id]);

  function handleCalculate() {
    const amt = parseFloat(investAmount);
    if (!amt || amt <= 0 || !product) return;
    const years = [1, 3, 5, 10];
    const results = years.map(y => ({
      year: y,
      value: calculateProjection(amt, product.expectedReturn, y),
      profit: calculateProjection(amt, product.expectedReturn, y) - amt
    }));
    setProjections(results);
  }

  function handleAddToPortfolio() {
    const amt = parseFloat(portfolioAmount);
    if (!amt || amt < product.minInvestment) {
      setAddErr(`Minimum amount is ${formatPKR(product.minInvestment)}`);
      return;
    }
    const ok = addToPortfolio(product, amt);
    if (ok) {
      setAddedMsg('Added to portfolio!');
      setShowAmtInput(false);
      setTimeout(() => setAddedMsg(''), 3000);
    } else {
      setAddErr('Already in your portfolio.');
    }
  }

  const riskPercent = { low: 25, medium: 58, high: 88 };

  if (loading) return (
    <div className="loading-state page-fade"><div className="spinner"></div><span>Loading product...</span></div>
  );

  if (notFound) return (
    <div className="page-container page-fade">
      <div className="empty-state" style={{ paddingTop: '80px' }}>
        <h3>Product not found</h3>
        <p>The product ID "{id}" doesn't exist.</p>
        <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px' }}>Back to Products</Link>
      </div>
    </div>
  );

  const insight = generateDecisionInsight(product);
  const inPortfolio = isInPortfolio(product.id);

  return (
    <div className="detail-page page-fade">
      <div className="page-container">
        <Link to="/products" className="back-link">← Back to Products</Link>

        <div className="detail-layout">
          {/* LEFT - main info */}
          <div className="detail-main">
            <div className="detail-card card">
              <div className="detail-top">
                <img src={product.image} alt={product.name} className="detail-img" />
                <div className="detail-meta">
                  <div className="detail-tags">
                    <span className="cat-badge">{getLabel('category', product.category)}</span>
                    <RiskBadge riskLevel={product.riskLevel} />
                  </div>
                  <h1 className="detail-title">{product.name}</h1>
                  <div className="detail-return">
                    <span className="big-return">{product.expectedReturn}%</span>
                    <span className="return-desc">Expected Annual Return</span>
                  </div>
                </div>
              </div>

              <p className="detail-description">{product.description}</p>

              {/* attributes grid */}
              <div className="attributes-grid">
                {[
                  { label: 'Min. Investment', value: formatPKR(product.minInvestment) },
                  { label: 'Liquidity', value: getLabel('liquidity', product.liquidity) },
                  { label: 'Time Horizon', value: getLabel('timeHorizon', product.timeHorizon) },
                  { label: 'Category', value: getLabel('category', product.category) }
                ].map(attr => (
                  <div key={attr.label} className="attr-box">
                    <span className="attr-label">{attr.label}</span>
                    <span className="attr-value">{attr.value}</span>
                  </div>
                ))}
              </div>

              {/* risk visualization */}
              <div className="risk-viz">
                <p className="viz-label">Risk Level</p>
                <div className="risk-track">
                  <div
                    className="risk-progress"
                    style={{
                      width: `${riskPercent[product.riskLevel]}%`,
                      background: product.riskLevel === 'low' ? 'var(--risk-low)' : product.riskLevel === 'medium' ? 'var(--risk-medium)' : 'var(--risk-high)'
                    }}
                  ></div>
                </div>
                <div className="risk-labels">
                  <span>Low</span><span>Medium</span><span>High</span>
                </div>
              </div>

              {/* decision insight */}
              <div className="insight-box">
                <h3 className="insight-title">Who is this for?</h3>
                <p className="insight-text">{insight}</p>
              </div>
            </div>

            {/* return calculator */}
            <div className="calculator-card card">
              <h3>Return Projection Calculator</h3>
              <p className="calc-sub">See how much your investment could grow</p>
              <div className="calc-row">
                <input
                  type="number"
                  placeholder="Enter amount (PKR)"
                  value={investAmount}
                  onChange={e => setInvestAmount(e.target.value)}
                  className="calc-input"
                />
                <button className="btn-primary" onClick={handleCalculate}>Calculate</button>
              </div>

              {projections.length > 0 && (
                <div className="projections">
                  {projections.map(p => (
                    <div key={p.year} className="projection-row">
                      <span className="proj-year">{p.year} Year{p.year > 1 ? 's' : ''}</span>
                      <span className="proj-value">{formatPKR(p.value)}</span>
                      <span className="proj-profit">+{formatPKR(p.profit)}</span>
                    </div>
                  ))}
                  <p className="calc-note">Based on {product.expectedReturn}% annual return (compound interest)</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT - sidebar */}
          <aside className="detail-sidebar">
            <div className="card sidebar-card">
              <h3>Add to Portfolio</h3>
              {addedMsg && <p className="success-msg">{addedMsg}</p>}

              {inPortfolio ? (
                <p className="already-msg">✓ Already in your portfolio</p>
              ) : !showAmtInput ? (
                <button className="btn-primary full-width" onClick={() => setShowAmtInput(true)}>
                  + Add to Portfolio
                </button>
              ) : (
                <div className="sidebar-add">
                  <p className="sidebar-hint">Min: {formatPKR(product.minInvestment)}</p>
                  <input
                    type="number"
                    placeholder="Investment amount (PKR)"
                    value={portfolioAmount}
                    onChange={e => { setPortfolioAmount(e.target.value); setAddErr(''); }}
                    className="calc-input"
                  />
                  {addErr && <p className="err-text">{addErr}</p>}
                  <button className="btn-primary full-width" onClick={handleAddToPortfolio}>Confirm</button>
                  <button className="btn-secondary full-width" style={{ marginTop: '8px' }} onClick={() => setShowAmtInput(false)}>Cancel</button>
                </div>
              )}

              <Link to="/portfolio" className="btn-secondary full-width" style={{ display: 'block', marginTop: '12px', textAlign: 'center' }}>
                View Portfolio
              </Link>
            </div>

            <div className="card sidebar-card">
              <h3>Key Facts</h3>
              <ul className="key-facts">
                <li><span>Risk</span><RiskBadge riskLevel={product.riskLevel} size="sm" /></li>
                <li><span>Return</span><strong className="gold-text">{product.expectedReturn}%/yr</strong></li>
                <li><span>Liquidity</span><strong>{getLabel('liquidity', product.liquidity)}</strong></li>
                <li><span>Horizon</span><strong>{getLabel('timeHorizon', product.timeHorizon)}</strong></li>
                <li><span>Min. Invest</span><strong>{formatPKR(product.minInvestment)}</strong></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
