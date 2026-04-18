import { createContext, useContext, useState } from 'react';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState({
    items: [],
    totalInvested: 0,
    weightedReturn: 0,
    riskDistribution: { low: 0, medium: 0, high: 0 }
  });

  // recalculate stats whenever items change
  function recalculate(items) {
    const total = items.reduce((sum, item) => sum + item.allocatedAmount, 0);

    // weighted return = each product's share * its return rate
    const weightedReturn = total > 0
      ? items.reduce((sum, item) =>
          sum + (item.allocatedAmount / total) * item.expectedReturn, 0)
      : 0;

    // risk distribution as percentages
    const riskDist = { low: 0, medium: 0, high: 0 };
    if (total > 0) {
      items.forEach(item => {
        riskDist[item.riskLevel] += (item.allocatedAmount / total) * 100;
      });
    }

    // round to 2 decimal places
    Object.keys(riskDist).forEach(k => {
      riskDist[k] = parseFloat(riskDist[k].toFixed(1));
    });

    return {
      items,
      totalInvested: total,
      weightedReturn: parseFloat(weightedReturn.toFixed(2)),
      riskDistribution: riskDist
    };
  }

  function addToPortfolio(product, amount) {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return false;

    // don't add duplicate
    const exists = portfolio.items.find(i => i.id === product.id);
    if (exists) return false;

    const newItem = { ...product, allocatedAmount: amt };
    const newItems = [...portfolio.items, newItem];
    setPortfolio(recalculate(newItems));
    return true;
  }

  function removeFromPortfolio(productId) {
    const newItems = portfolio.items.filter(i => i.id !== productId);
    setPortfolio(recalculate(newItems));
  }

  function updateAllocation(productId, newAmount) {
    const amt = parseFloat(newAmount);
    if (!amt || amt <= 0) return;

    const newItems = portfolio.items.map(item =>
      item.id === productId ? { ...item, allocatedAmount: amt } : item
    );
    setPortfolio(recalculate(newItems));
  }

  function isInPortfolio(productId) {
    return portfolio.items.some(i => i.id === productId);
  }

  return (
    <PortfolioContext.Provider value={{
      portfolio,
      addToPortfolio,
      removeFromPortfolio,
      updateAllocation,
      isInPortfolio
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
