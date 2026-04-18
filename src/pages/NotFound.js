import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page-container page-fade" style={{ textAlign: 'center', paddingTop: '100px' }}>
      <div style={{ fontSize: '4rem', marginBottom: '16px' }}>◈</div>
      <h1 style={{ fontSize: '5rem', color: 'var(--gold-400)', fontFamily: 'Playfair Display, serif' }}>404</h1>
      <h2 style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );
}

export default NotFound;
