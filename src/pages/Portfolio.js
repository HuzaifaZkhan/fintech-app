import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import PortfolioSummary from '../components/PortfolioSummary';
import RiskBadge from '../components/RiskBadge';
import { formatPKR, getLabel } from '../utils/transformData';
import './Portfolio.css';

function Portfolio() {
  const { portfolio, removeFromPortfolio, updateAllocation } = usePortfolio();
  const [editingId, setEditingId] = useState(null);
  const [editAmount, setEditAmount] = useState('');
  const [editErr, setEditErr] = useState('');

  function startEdit(item) {
    setEditingId(item.id);
    setEditAmount(item.allocatedAmount.toString());
    setEditErr('');
  }

  function saveEdit(item) {
    const amt = parseFloat(editAmount);
    if (!amt || amt < item.minInvestment) {
      setEditErr(`Min: ${formatPKR(item.minInvestment)}`);
      return;
    }
    updateAllocation(item.id, amt);
    setEditingId(null);
    setEditErr('');
  }

  if (portfolio.items.length === 0) {
    return (
      <div className="portfolio-page page-fade">
        <div className="page-container">
          <h1 style={{ marginBottom: '8px' }}>My Portfolio</h1>
          <div className="empty-state" style={{ paddingTop: '60px' }}>
            <div className="empty-icon">📊</div>
            <h3>Your portfolio is empty</h3>
            <p>Browse products and add them to your portfolio to track your investments.</p>
            <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px' }}>
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-page page-fade">
      <div className="page-container">
        <div className="portfolio-header">
          <h1>My Portfolio</h1>
          <p className="page-sub">{portfolio.items.length} product{portfolio.items.length !== 1 ? 's' : ''} · {formatPKR(portfolio.totalInvested)} invested</p>
        </div>

        <div className="portfolio-layout">
          {/* items list */}
          <div className="portfolio-items">
            {portfolio.items.map(item => (
              <div key={item.id} className="portfolio-item card">
                <img src={item.image} alt={item.name} className="item-img" />

                <div className="item-info">
                  <div className="item-top">
                    <h3 className="item-name">{item.name}</h3>
                    <RiskBadge riskLevel={item.riskLevel} size="sm" />
                  </div>
                  <div className="item-meta">
                    <span>{getLabel('category', item.category)}</span>
                    <span>·</span>
                    <span className="gold-text">{item.expectedReturn}% return</span>
                    <span>·</span>
                    <span>{getLabel('timeHorizon', item.timeHorizon)}</span>
                  </div>
                </div>

                <div className="item-amount">
                  {editingId === item.id ? (
                    <div className="edit-amount">
                      <input
                        type="number"
                        value={editAmount}
                        onChange={e => { setEditAmount(e.target.value); setEditErr(''); }}
                        className="amount-edit-input"
                        autoFocus
                      />
                      {editErr && <p className="edit-err">{editErr}</p>}
                      <div className="edit-actions">
                        <button className="btn-primary" style={{ fontSize: '0.8rem', padding: '6px 14px' }} onClick={() => saveEdit(item)}>Save</button>
                        <button className="btn-cancel" onClick={() => setEditingId(null)}>✕</button>
                      </div>
                    </div>
                  ) : (
                    <div className="amount-display">
                      <span className="allocated-amt">{formatPKR(item.allocatedAmount)}</span>
                      <button className="edit-btn" onClick={() => startEdit(item)}>Edit</button>
                    </div>
                  )}
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromPortfolio(item.id)}
                  title="Remove from portfolio"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* summary sidebar */}
          <aside className="portfolio-sidebar">
            <PortfolioSummary portfolio={portfolio} />
            <Link to="/products" className="btn-secondary" style={{ display: 'block', textAlign: 'center', marginTop: '14px' }}>
              + Add More Products
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
