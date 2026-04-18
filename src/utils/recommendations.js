// recommendation engine
// takes user profile + all products, returns matching products sorted by relevance

export function getRecommendations(products, userProfile) {
  if (!userProfile || !userProfile.riskTolerance) return [];

  // conservative users see low + medium (student decision: slightly broader for discovery)
  // moderate users see low + medium
  // aggressive users see all
  const riskMapping = {
    'conservative': ['low', 'medium'],
    'moderate': ['low', 'medium'],
    'aggressive': ['low', 'medium', 'high']
  };

  const horizonMapping = {
    'short': ['short'],
    'medium': ['short', 'medium'],
    'long': ['short', 'medium', 'long']
  };

  const liquidityMapping = {
    'easy': ['easy'],
    'moderate': ['easy', 'moderate'],
    'locked': ['easy', 'moderate', 'locked']
  };

  const allowedRisk = riskMapping[userProfile.riskTolerance] || ['low'];
  const allowedHorizon = horizonMapping[userProfile.investmentHorizon] || ['short'];
  const allowedLiquidity = liquidityMapping[userProfile.liquidityPreference] || ['easy'];

  // filter by budget first
  const affordable = products.filter(p =>
    p.minInvestment <= userProfile.monthlyCapacity
  );

  // apply all filters together (AND logic)
  const matched = affordable.filter(p =>
    allowedRisk.includes(p.riskLevel) &&
    allowedHorizon.includes(p.timeHorizon) &&
    allowedLiquidity.includes(p.liquidity)
  );

  // sort: conservative = lowest risk first, then by return
  // aggressive = highest return first
  if (userProfile.riskTolerance === 'conservative') {
    const riskOrder = { low: 0, medium: 1, high: 2 };
    return matched.sort((a, b) => {
      if (riskOrder[a.riskLevel] !== riskOrder[b.riskLevel]) {
        return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
      }
      return b.expectedReturn - a.expectedReturn;
    });
  } else {
    return matched.sort((a, b) => b.expectedReturn - a.expectedReturn);
  }
}

// generates a text explanation of who this product suits
export function generateDecisionInsight(product) {
  const insights = [];

  if (product.riskLevel === 'low') {
    insights.push('Good for conservative investors who want to protect their money.');
  } else if (product.riskLevel === 'medium') {
    insights.push('Suitable for moderate investors who can handle some ups and downs.');
  } else if (product.riskLevel === 'high') {
    insights.push('Best for aggressive investors comfortable with significant volatility.');
  }

  if (product.liquidity === 'locked') {
    insights.push('Your money will be locked in — early withdrawal may have penalties.');
  } else if (product.liquidity === 'easy') {
    insights.push('You can access your money easily if needed.');
  } else {
    insights.push('Withdrawing funds has some restrictions but is possible.');
  }

  if (product.timeHorizon === 'long') {
    insights.push('Works best when held for 5+ years to get the full benefit.');
  } else if (product.timeHorizon === 'short') {
    insights.push('Suitable for short-term goals within 1-2 years.');
  } else {
    insights.push('A medium-term commitment of 3-5 years is recommended.');
  }

  if (product.expectedReturn > 15) {
    insights.push('High return potential but comes with higher risk of loss too.');
  } else if (product.expectedReturn < 6) {
    insights.push('Returns are modest but consistent and predictable.');
  }

  return insights.join(' ');
}

// calculates projected return on an investment amount over years
export function calculateProjection(amount, returnRate, years) {
  // compound interest: A = P(1 + r/100)^t
  const result = amount * Math.pow(1 + returnRate / 100, years);
  return parseFloat(result.toFixed(0));
}
