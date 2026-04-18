import { NavLink } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import './Navbar.css';

function Navbar() {
  const { portfolio } = usePortfolio();
  const count = portfolio.items.length;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-text">FinVest<span className="brand-gold">PK</span></span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Products
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            My Profile
          </NavLink>
          <NavLink to="/recommendations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Recommendations
          </NavLink>
          <NavLink to="/portfolio" className={({ isActive }) => isActive ? 'nav-link portfolio-link active' : 'nav-link portfolio-link'}>
            Portfolio
            {count > 0 && <span className="portfolio-badge">{count}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
