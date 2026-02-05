export interface Holding {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  currentPrice: number;
  value: number;
  costBasis: number;
  gainLoss: number;
  gainLossPercent: number;
  sector: string;
  accountType: 'TFSA' | 'RRSP' | 'TRADING';
}

export interface Account {
  id: string;
  type: 'TFSA' | 'RRSP' | 'TRADING' | 'CHEQUING';
  name: string;
  value: number;
  gainLossPercent: number | null;
}

export interface Portfolio {
  id: string;
  userId: string;
  totalValue: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  holdings: Holding[];
  accounts: Account[];
}

// Mock portfolio data
export const mockPortfolio: Portfolio = {
  id: 'portfolio-1',
  userId: 'user-demo',
  totalValue: 47250.82,
  totalGainLoss: 8420.15,
  totalGainLossPercent: 21.7,
  holdings: [
    {
      id: 'holding-1',
      symbol: 'VFV',
      name: 'Vanguard S&P 500 Index ETF',
      shares: 85,
      currentPrice: 142.50,
      value: 12112.50,
      costBasis: 10200.00,
      gainLoss: 1912.50,
      gainLossPercent: 18.75,
      sector: 'Broad Market ETF',
      accountType: 'TFSA',
    },
    {
      id: 'holding-2',
      symbol: 'QQQ',
      name: 'Invesco QQQ Trust',
      shares: 22,
      currentPrice: 485.20,
      value: 10674.40,
      costBasis: 8800.00,
      gainLoss: 1874.40,
      gainLossPercent: 21.30,
      sector: 'Tech ETF',
      accountType: 'TFSA',
    },
    {
      id: 'holding-3',
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      shares: 15,
      currentPrice: 875.50,
      value: 13132.50,
      costBasis: 9000.00,
      gainLoss: 4132.50,
      gainLossPercent: 45.92,
      sector: 'Technology',
      accountType: 'RRSP',
    },
    {
      id: 'holding-4',
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 28,
      currentPrice: 185.25,
      value: 5187.00,
      costBasis: 4500.00,
      gainLoss: 687.00,
      gainLossPercent: 15.27,
      sector: 'Technology',
      accountType: 'RRSP',
    },
    {
      id: 'holding-5',
      symbol: 'APLD',
      name: 'Applied Digital Corporation',
      shares: 450,
      currentPrice: 7.82,
      value: 3519.00,
      costBasis: 4050.00,
      gainLoss: -531.00,
      gainLossPercent: -13.11,
      sector: 'AI Infrastructure',
      accountType: 'TRADING',
    },
    {
      id: 'holding-6',
      symbol: 'IREN',
      name: 'Iris Energy Limited',
      shares: 180,
      currentPrice: 14.58,
      value: 2624.40,
      costBasis: 2750.00,
      gainLoss: -125.60,
      gainLossPercent: -4.57,
      sector: 'AI Infrastructure',
      accountType: 'TRADING',
    },
  ],
  accounts: [
    { id: 'acc-1', type: 'CHEQUING', name: 'Chequing', value: 2450.32, gainLossPercent: null },
    { id: 'acc-2', type: 'TFSA', name: 'TFSA', value: 22786.90, gainLossPercent: 19.85 },
    { id: 'acc-3', type: 'RRSP', name: 'RRSP', value: 18319.50, gainLossPercent: 35.68 },
    { id: 'acc-4', type: 'TRADING', name: 'Trading', value: 6143.40, gainLossPercent: -9.66 },
  ],
};

// Helper functions
export const getSectorAllocation = (portfolio: Portfolio) => {
  const sectors: Record<string, number> = {};
  portfolio.holdings.forEach(h => {
    sectors[h.sector] = (sectors[h.sector] || 0) + h.value;
  });

  return Object.entries(sectors).map(([sector, value]) => ({
    sector,
    value,
    percentage: Number(((value / portfolio.totalValue) * 100).toFixed(1)),
  }));
};

export const getTopPerformer = (portfolio: Portfolio) => {
  return [...portfolio.holdings].sort((a, b) => b.gainLossPercent - a.gainLossPercent)[0];
};

export const getWorstPerformer = (portfolio: Portfolio) => {
  return [...portfolio.holdings].sort((a, b) => a.gainLossPercent - b.gainLossPercent)[0];
};

export const getLosingHoldings = (portfolio: Portfolio) => {
  return portfolio.holdings.filter(h => h.gainLossPercent < 0);
};