import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterPanel from '../components/FilterPanel';
import { transformToFinancialProduct } from '../utils/transformData';
import './Products.css';

function Products() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();

  // default filters - all open
  const [filters, setFilters] = useState({
    riskLevel: [],
    category: [],
    liquidity: 'all',
    timeHorizon: 'all',
    minReturn: 0,
    maxReturn: 30,
    maxBudget: 1000000
  });

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        const transformed = data.map(transformToFinancialProduct);
        setAllProducts(transformed);
        setLoading(false);

        // if came from home page category click, apply that filter
        const cat = searchParams.get('category');
        if (cat) {
          setFilters(prev => ({ ...prev, category: [cat] }));
        }
      })
      .catch(() => {
        setError('Could not load products. Check your connection.');
        setLoading(false);
      });
  }, []);

  // apply all filters with AND logic
  // each product must pass every active filter
  const filtered = allProducts.filter(p => {
    const riskOk = filters.riskLevel.length === 0 || filters.riskLevel.includes(p.riskLevel);
    const catOk = filters.category.length === 0 || filters.category.includes(p.category);
    const returnOk = p.expectedReturn >= filters.minReturn && p.expectedReturn <= filters.maxReturn;
    const liquidityOk = filters.liquidity === 'all' || p.liquidity === filters.liquidity;
    const horizonOk = filters.timeHorizon === 'all' || p.timeHorizon === filters.timeHorizon;
    const budgetOk = p.minInvestment <= filters.maxBudget;

    return riskOk && catOk && returnOk && liquidityOk && horizonOk && budgetOk;
  });

  return (
    <div className="products-page page-fade">
      <div className="products-header">
        <div className="page-container">
          <h1>All Financial Products</h1>
          <p className="page-sub">Use filters to find products that match your needs</p>
        </div>
      </div>

      <div className="page-container">
        <div className="products-layout">
          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            productCount={filtered.length}
          />

          <main className="products-main">
            {loading && (
              <div className="loading-state">
                <div className="spinner"></div>
                <span>Fetching products...</span>
              </div>
            )}

            {error && <p className="error-msg">{error}</p>}

            {!loading && !error && filtered.length === 0 && (
              <div className="empty-state">
                <h3>No products match your filters</h3>
                <p>Try removing some filters to see more results.</p>
              </div>
            )}

            {!loading && !error && filtered.length > 0 && (
              <>
                <p className="results-count">{filtered.length} products found</p>
                <div className="products-grid products-animate">
                  {filtered.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Products;
