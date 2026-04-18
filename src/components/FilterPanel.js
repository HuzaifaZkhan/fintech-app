import './FilterPanel.css';

function FilterPanel({ filters, onFilterChange, productCount }) {
  function handleCheckbox(field, value) {
    const current = filters[field] || [];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    onFilterChange({ ...filters, [field]: updated });
  }

  function handleSelect(field, value) {
    onFilterChange({ ...filters, [field]: value });
  }

  function handleRange(field, value) {
    onFilterChange({ ...filters, [field]: parseFloat(value) });
  }

  function resetFilters() {
    onFilterChange({
      riskLevel: [],
      category: [],
      liquidity: 'all',
      timeHorizon: 'all',
      minReturn: 0,
      maxReturn: 30,
      maxBudget: 1000000
    });
  }

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <span className="product-count">{productCount} products</span>
      </div>

      {/* risk level - multi checkbox */}
      <div className="filter-group">
        <label className="filter-label">Risk Level</label>
        {['low', 'medium', 'high'].map(r => (
          <label key={r} className="checkbox-label">
            <input
              type="checkbox"
              checked={(filters.riskLevel || []).includes(r)}
              onChange={() => handleCheckbox('riskLevel', r)}
            />
            <span className={`risk-dot risk-${r}`}></span>
            {r.charAt(0).toUpperCase() + r.slice(1)} Risk
          </label>
        ))}
      </div>

      {/* category - multi checkbox */}
      <div className="filter-group">
        <label className="filter-label">Category</label>
        {['savings', 'investment', 'insurance', 'crypto'].map(c => (
          <label key={c} className="checkbox-label">
            <input
              type="checkbox"
              checked={(filters.category || []).includes(c)}
              onChange={() => handleCheckbox('category', c)}
            />
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </label>
        ))}
      </div>

      {/* return range */}
      <div className="filter-group">
        <label className="filter-label">
          Min Return: <span className="gold-text">{filters.minReturn || 0}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="25"
          step="0.5"
          value={filters.minReturn || 0}
          onChange={e => handleRange('minReturn', e.target.value)}
          className="range-slider"
        />
        <label className="filter-label" style={{ marginTop: '10px' }}>
          Max Return: <span className="gold-text">{filters.maxReturn || 30}%</span>
        </label>
        <input
          type="range"
          min="5"
          max="30"
          step="0.5"
          value={filters.maxReturn || 30}
          onChange={e => handleRange('maxReturn', e.target.value)}
          className="range-slider"
        />
      </div>

      {/* liquidity */}
      <div className="filter-group">
        <label className="filter-label">Liquidity</label>
        <select
          value={filters.liquidity || 'all'}
          onChange={e => handleSelect('liquidity', e.target.value)}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="easy">Easy Access</option>
          <option value="moderate">Moderate</option>
          <option value="locked">Locked</option>
        </select>
      </div>

      {/* time horizon */}
      <div className="filter-group">
        <label className="filter-label">Time Horizon</label>
        <select
          value={filters.timeHorizon || 'all'}
          onChange={e => handleSelect('timeHorizon', e.target.value)}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="short">Short Term</option>
          <option value="medium">Medium Term</option>
          <option value="long">Long Term</option>
        </select>
      </div>

      {/* budget filter */}
      <div className="filter-group">
        <label className="filter-label">
          Max Investment: <span className="gold-text">PKR {(filters.maxBudget || 1000000).toLocaleString()}</span>
        </label>
        <input
          type="range"
          min="1000"
          max="1000000"
          step="1000"
          value={filters.maxBudget || 1000000}
          onChange={e => handleRange('maxBudget', e.target.value)}
          className="range-slider"
        />
      </div>

      <button className="btn-secondary reset-btn" onClick={resetFilters}>
        Reset Filters
      </button>
    </aside>
  );
}

export default FilterPanel;
