import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUserProfile } from '../context/UserProfileContext';
import ProductCard from '../components/ProductCard';
import { transformToFinancialProduct } from '../utils/transformData';
import './Recommendations.css';

function Recommendations() {
  const { profile, isProfileComplete, getMatchingProducts } = useUserProfile();
  const [allProducts, setAllProducts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasClicked, setHasClicked] = useState(false);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setAllProducts(data.map(transformToFinancialProduct));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function handleGetRecommendations() {
    const results = getMatchingProducts(allProducts);
    setRecommendations(results);
    setHasClicked(true);
  }

  if (!isProfileComplete()) {
    return (
      <div className="rec-page page-fade">
        <div className="page-container">
          <div className="no-profile-state">
            <div className="no-profile-icon">👤</div>
            <h2>No Profile Found</h2>
            <p>You need to fill in your financial profile before we can show you recommendations.</p>
            <Link to="/profile" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px' }}>
              Create My Profile
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rec-page page-fade">
      <div className="page-container">
        <div className="rec-header">
          <h1>My Recommendations</h1>
          <p className="page-sub">Products matched to your financial profile</p>
        </div>

        {/* profile summary */}
        <div className="profile-chip-row">
          <span className="profile-chip">Risk: <strong>{profile.riskTolerance}</strong></span>
          <span className="profile-chip">Horizon: <strong>{profile.investmentHorizon} term</strong></span>
          <span className="profile-chip">Budget: <strong>PKR {parseFloat(profile.monthlyCapacity).toLocaleString()}/mo</strong></span>
          <span className="profile-chip">Goal: <strong>{profile.investmentGoal}</strong></span>
          <Link to="/profile" className="edit-profile-link">Edit Profile</Link>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <span>Loading products...</span>
          </div>
        )}

        {!loading && !hasClicked && (
          <div className="get-rec-state">
            <p className="get-rec-text">
              We have your profile ready. Click below to see which products match your criteria.
            </p>
            <button className="btn-primary get-rec-btn" onClick={handleGetRecommendations}>
              Get My Recommendations
            </button>
          </div>
        )}

        {hasClicked && recommendations.length === 0 && (
          <div className="empty-state">
            <h3>No matching products found</h3>
            <p>
              Your current profile filters are quite specific. Try adjusting your monthly capacity or
              liquidity preference in your profile.
            </p>
            <Link to="/profile" className="btn-secondary" style={{ display: 'inline-block', marginTop: '16px' }}>
              Update Profile
            </Link>
          </div>
        )}

        {hasClicked && recommendations.length > 0 && (
          <>
            <div className="rec-count-bar">
              <span className="rec-count">
                {recommendations.length} product{recommendations.length !== 1 ? 's' : ''} match your profile
              </span>
              <button className="btn-secondary refresh-btn" onClick={handleGetRecommendations}>
                Refresh
              </button>
            </div>
            <div className="products-grid rec-animate">
              {recommendations.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Recommendations;
