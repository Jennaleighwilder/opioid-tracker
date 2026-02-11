/**
 * Utility functions for opioid profiteering calculations
 */

export const formatCurrency = (value) => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(2)}B`;
  } else if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  } else if (value >= 1000) {
    return `$${(value / 1000).toFixed(2)}K`;
  }
  return `$${value.toLocaleString()}`;
};

export const formatNumber = (value) => {
  return value.toLocaleString();
};

export const formatPercent = (value) => {
  return `${value.toFixed(1)}%`;
};

export const calculateVictimEquivalent = (dollarAmount, avgSettlement = 10000) => {
  return Math.floor(dollarAmount / avgSettlement);
};

export const calculateTreatmentBeds = (dollarAmount, costPerBed = 100000) => {
  return Math.floor(dollarAmount / costPerBed);
};

export const calculateCounselors = (dollarAmount, salaryCost = 50000) => {
  return Math.floor(dollarAmount / salaryCost);
};
