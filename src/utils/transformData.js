// transforms raw Fake Store API product into a financial product
// the mapping is deterministic - same input always gives same output

const categoryMapping = {
  'electronics': 'investment',
  'jewelery': 'savings',
  "men's clothing": 'insurance',
  "women's clothing": 'crypto'
};

const riskMapping = {
  'investment': 'medium',
  'savings': 'low',
  'insurance': 'low',
  'crypto': 'high'
};

// liquidity depends on category - savings easy to access, insurance locked, etc.
function assignLiquidity(category) {
  const map = {
    'savings': 'easy',
    'investment': 'moderate',
    'insurance': 'locked',
    'crypto': 'easy'
  };
  return map[category] || 'moderate';
}

// time horizon based on risk - high risk means long term, low risk short term
function assignTimeHorizon(riskLevel) {
  const map = {
    'low': 'short',
    'medium': 'medium',
    'high': 'long'
  };
  return map[riskLevel] || 'medium';
}

// return range based on risk - consistent with real finance logic
// low risk = 3-7%, medium = 7-12%, high = 12-27%
// we use product id to make it deterministic (not random each time)
function assignExpectedReturn(riskLevel, productId) {
  const seed = productId % 10; // 0-9, consistent per product
  const ranges = {
    'low': 3 + (seed * 0.4),       // 3% to 6.6%
    'medium': 7 + (seed * 0.5),    // 7% to 11.5%
    'high': 12 + (seed * 1.5)      // 12% to 25.5%
  };
  return parseFloat((ranges[riskLevel] || 5).toFixed(1));
}

export function transformToFinancialProduct(apiProduct) {
  const category = categoryMapping[apiProduct.category] || 'investment';
  const riskLevel = riskMapping[category];
  const liquidity = assignLiquidity(category);
  const timeHorizon = assignTimeHorizon(riskLevel);
  const expectedReturn = assignExpectedReturn(riskLevel, apiProduct.id);

  // scale price to PKR minimum investment (price * 1000, rounded to nearest 500)
  const rawMin = Math.round(apiProduct.price * 1000);
  const minInvestment = Math.round(rawMin / 500) * 500;

  return {
    id: apiProduct.id,
    name: apiProduct.title.length > 50
      ? apiProduct.title.substring(0, 50) + '...'
      : apiProduct.title,
    category,
    description: apiProduct.description,
    expectedReturn,
    riskLevel,
    liquidity,
    timeHorizon,
    minInvestment: Math.max(minInvestment, 1000), // minimum 1000 PKR
    image: apiProduct.image,
    rating: apiProduct.rating?.rate || 0
  };
}

// format PKR amounts with commas
export function formatPKR(amount) {
  if (!amount && amount !== 0) return 'N/A';
  return 'PKR ' + amount.toLocaleString('en-PK');
}

// get color based on risk level
export function getRiskColor(riskLevel) {
  const colors = {
    low: '#2ecc71',
    medium: '#f39c12',
    high: '#e74c3c'
  };
  return colors[riskLevel] || '#999';
}

// get readable label for enum values
export function getLabel(key, value) {
  const labels = {
    riskLevel: { low: 'Low Risk', medium: 'Medium Risk', high: 'High Risk' },
    liquidity: { easy: 'Easy Access', moderate: 'Moderate', locked: 'Locked' },
    timeHorizon: { short: 'Short Term', medium: 'Medium Term', long: 'Long Term' },
    category: { savings: 'Savings', investment: 'Investment', insurance: 'Insurance', crypto: 'Crypto' }
  };
  return labels[key]?.[value] || value;
}
