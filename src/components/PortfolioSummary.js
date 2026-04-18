import { formatPKR } from '../utils/transformData';
import './PortfolioSummary.css';

function PortfolioSummary({ portfolio }) {
  const { totalInvested, weightedReturn, riskDistribution, items } = portfolio;

  const highRiskPct = riskDistribution.high || 0;
  const showWarning = highRiskPct > 70;

  return (
    <div className="portfolio-summary">
      <h3 className="summary-title">Portfolio Overview</h3>

      <div className="summary-stats">
        <div className="stat-box">
          <span className="stat-label">Total Invested</span>
          <span className="stat-value gold">{formatPKR(totalInvested)}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Weighted Return</span>
          <span className="stat-value gold">{weightedReturn}% / yr</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Products</span>
          <span className="stat-value">{items.length}</span>
        </div>
      </div>

      {/* risk distribution bars */}
      <div className="risk-dist">
        <p className="filter-label">Risk Distribution</p>
        {['low', 'medium', 'high'].map(level => (
          <div key={level} className="risk-bar-row">
            <span className="risk-bar-label">{level.charAt(0).toUpperCase() + level.slice(1)}</span>
            <div className="risk-bar-track">
              <div
                className={`risk-bar-fill risk-fill-${level}`}
                style={{ width: `${riskDistribution[level] || 0}%` }}
              ></div>
            </div>
            <span className="risk-bar-pct">{(riskDistribution[level] || 0).toFixed(0)}%</span>
          </div>
        ))}
      </div>

      {showWarning && (
        <div className="portfolio-warning">
          ⚠️ Over 70% of your portfolio is in high-risk products. Consider diversifying.
        </div>
      )}
    </div>
  );
}

export default PortfolioSummary;
