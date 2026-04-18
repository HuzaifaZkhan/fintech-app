import { getLabel } from '../utils/transformData';

// shows a colored badge for risk level
// size can be 'sm' or 'md'
function RiskBadge({ riskLevel, size = 'md' }) {
  const colorMap = {
    low: { bg: 'rgba(46, 204, 113, 0.15)', color: '#2ecc71', border: 'rgba(46, 204, 113, 0.3)' },
    medium: { bg: 'rgba(243, 156, 18, 0.15)', color: '#f39c12', border: 'rgba(243, 156, 18, 0.3)' },
    high: { bg: 'rgba(231, 76, 60, 0.15)', color: '#e74c3c', border: 'rgba(231, 76, 60, 0.3)' }
  };

  const colors = colorMap[riskLevel] || colorMap.medium;
  const label = getLabel('riskLevel', riskLevel);

  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: size === 'sm' ? '3px 8px' : '4px 12px',
    borderRadius: '20px',
    fontSize: size === 'sm' ? '0.75rem' : '0.82rem',
    fontWeight: '600',
    background: colors.bg,
    color: colors.color,
    border: `1px solid ${colors.border}`,
    letterSpacing: '0.3px'
  };

  const dotStyle = {
    width: size === 'sm' ? '6px' : '7px',
    height: size === 'sm' ? '6px' : '7px',
    borderRadius: '50%',
    background: colors.color,
    flexShrink: 0
  };

  return (
    <span style={style}>
      <span style={dotStyle}></span>
      {label}
    </span>
  );
}

export default RiskBadge;
