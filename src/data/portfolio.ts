export interface Holding {
  symbol: string;
  name: string;
  shares: number;
  currentPrice: number;
  value: number;
  costBasis: number;
  gainLoss: number;
  gainLossPercent: number;
  sector: string;
  account: 'TFSA' | 'RRSP' | 'Trading';
}

export interface Account {
  type: 'TFSA' | 'RRSP' | 'Trading';
  value: number;
  gainLossPercent: number;
}

export interface Portfolio {
  totalValue: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  holdings: Holding[];
  accounts: Account[];
}

export const portfolio: Portfolio = {
  totalValue: 47250.82,
  totalGainLoss: 8420.15,
  totalGainLossPercent: 21.7,
  holdings: [
    {
      symbol: 'VFV',
      name: 'Vanguard S&P 500 Index ETF',
      shares: 85,
      currentPrice: 142.50,
      value: 12112.50,
      costBasis: 10200.00,
      gainLoss: 1912.50,
      gainLossPercent: 18.75,
      sector: 'Broad Market ETF',
      account: 'TFSA',
    },
    {
      symbol: 'QQQ',
      name: 'Invesco QQQ Trust',
      shares: 22,
      currentPrice: 485.20,
      value: 10674.40,
      costBasis: 8800.00,
      gainLoss: 1874.40,
      gainLossPercent: 21.30,
      sector: 'Tech ETF',
      account: 'TFSA',
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      shares: 15,
      currentPrice: 875.50,
      value: 13132.50,
      costBasis: 9000.00,
      gainLoss: 4132.50,
      gainLossPercent: 45.92,
      sector: 'Technology',
      account: 'RRSP',
    },
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 28,
      currentPrice: 185.25,
      value: 5187.00,
      costBasis: 4500.00,
      gainLoss: 687.00,
      gainLossPercent: 15.27,
      sector: 'Technology',
      account: 'RRSP',
    },
    {
      symbol: 'APLD',
      name: 'Applied Digital Corporation',
      shares: 450,
      currentPrice: 7.82,
      value: 3519.00,
      costBasis: 4050.00,
      gainLoss: -531.00,
      gainLossPercent: -13.11,
      sector: 'AI Infrastructure',
      account: 'Trading',
    },
    {
      symbol: 'IREN',
      name: 'Iris Energy Limited',
      shares: 180,
      currentPrice: 14.58,
      value: 2624.40,
      costBasis: 2750.00,
      gainLoss: -125.60,
      gainLossPercent: -4.57,
      sector: 'AI Infrastructure',
      account: 'Trading',
    },
  ],
  accounts: [
    { type: 'TFSA', value: 22786.90, gainLossPercent: 19.85 },
    { type: 'RRSP', value: 18319.50, gainLossPercent: 35.68 },
    { type: 'Trading', value: 6143.40, gainLossPercent: -9.66 },
  ],
};

export const getSectorAllocation = () => {
  const sectors: Record<string, number> = {};
  portfolio.holdings.forEach(h => {
    sectors[h.sector] = (sectors[h.sector] || 0) + h.value;
  });

  return Object.entries(sectors).map(([sector, value]) => ({
    sector,
    value,
    percentage: ((value / portfolio.totalValue) * 100).toFixed(1),
  }));
};

export const getTopPerformer = () => {
  return [...portfolio.holdings].sort((a, b) => b.gainLossPercent - a.gainLossPercent)[0];
};

export const getWorstPerformer = () => {
  return [...portfolio.holdings].sort((a, b) => a.gainLossPercent - b.gainLossPercent)[0];
};

export const getLosingHoldings = () => {
  return portfolio.holdings.filter(h => h.gainLossPercent < 0);
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(value);
};

export const formatPercent = (value: number) => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};
