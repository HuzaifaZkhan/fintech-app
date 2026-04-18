import { Link } from 'react-router-dom';
import { useState } from 'react';
import RiskBadge from './RiskBadge';
import { formatPKR, getLabel } from '../utils/transformData';
import { usePortfolio } from '../context/PortfolioContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { isInPortfolio, addToPortfolio } = usePortfolio();
  const [showAmountInput, setShowAmountInput] = useState(false);
  const [amount, setAmount] = useState('');
  const [added, setAdded] = useState(false);
  const [err, setErr] = useState('');

  const inPortfolio = isInPortfolio(product.id);

  function handleAddClick() {
    if (inPortfolio) return;
    setShowAmountInput(true);
    setErr('');
  }

  function handleConfirm() {
    const amt = parseFloat(amount);
    if (!amt || amt < product.minInvestment) {
      setErr(`Min amount is ${formatPKR(product.minInvestment)}`);
      return;
    }
    const success = addToPortfolio(product, amt);
    if (success) {
      setAdded(true);
      setShowAmountInput(false);
      setTimeout(() => setAdded(false), 2500);
    }
  }

  const categoryColors = {
    savings: '#3498db',
    investment: '#9b59b6',
    insurance: '#1abc9c',
    crypto: '#e67e22'
  };

  return (
    <div className="product-card">
      <div className="card-image-wrap">
        <img src={product.image} alt={product.name} className="card-img" />
        <div className="details-overlay">
          <div className="overlay-item">
            <span className="overlay-label">Liquidity</span>
            <span className="overlay-val">{getLabel('liquidity', product.liquidity)}</span>
          </div>
          <div className="overlay-item">
            <span className="overlay-label">Time Horizon</span>
            <span className="overlay-val">{getLabel('timeHorizon', product.timeHorizon)}</span>
          </div>
          <div className="overlay-item">
            <span className="overlay-label">Min. Investment</span>
            <span className="overlay-val">{formatPKR(product.minInvestment)}</span>
          </div>
        </div>
      </div>

      <div className="card-body">
        <div className="card-top">
          <span className="category-tag" style={{ background: categoryColors[product.category] + '22', color: categoryColors[product.category], border: `1px solid ${categoryColors[product.category]}44` }}>
            {getLabel('category', product.category)}
          </span>
          <RiskBadge riskLevel={product.riskLevel} size="sm" />
        </div>

        <h3 className="card-title">{product.name}</h3>

        <div className="card-return">
          <span className="return-number">{product.expectedReturn}%</span>
          <span className="return-label">expected return/yr</span>
        </div>

        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '7px 14px' }}>
            View Details
          </Link>

          {!showAmountInput ? (
            <button
              className={inPortfolio || added ? 'btn-added' : 'btn-primary'}
              style={{ fontSize: '0.82rem', padding: '7px 14px' }}
              onClick={handleAddClick}
              disabled={inPortfolio || added}
            >
              {inPortfolio ? '✓ In Portfolio' : added ? '✓ Added' : '+ Portfolio'}
            </button>
          ) : (
            <div className="amount-input-wrap">
              <input
                type="number"
                placeholder="Amount (PKR)"
                value={amount}
                onChange={e => { setAmount(e.target.value); setErr(''); }}
                className="amount-input"
                autoFocus
              />
              <button className="btn-primary" style={{ fontSize: '0.8rem', padding: '6px 10px' }} onClick={handleConfirm}>Add</button>
              <button className="btn-cancel" onClick={() => setShowAmountInput(false)}>✕</button>
            </div>
          )}
        </div>
        {err && <p className="card-err">{err}</p>}
      </div>
    </div>
  );
}

export default ProductCard;
