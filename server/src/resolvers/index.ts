import { v4 as uuidv4 } from 'crypto';
import {
  mockPortfolio,
  getSectorAllocation,
  getTopPerformer,
  getWorstPerformer,
  getLosingHoldings,
} from '../data/portfolio.js';
import { generateAIResponse } from '../services/mockAI.js';

// Simple UUID generator without external dependency
const generateId = () => {
  return 'msg-' + Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const resolvers = {
  Query: {
    portfolio: () => mockPortfolio,
    holding: (_: unknown, { symbol }: { symbol: string }) => {
      return mockPortfolio.holdings.find(h => h.symbol === symbol);
    },
    account: (_: unknown, { type }: { type: string }) => {
      return mockPortfolio.accounts.find(a => a.type === type);
    },
  },

  Portfolio: {
    sectorAllocation: (portfolio: typeof mockPortfolio) => {
      return getSectorAllocation(portfolio);
    },
    topPerformer: (portfolio: typeof mockPortfolio) => {
      return getTopPerformer(portfolio);
    },
    worstPerformer: (portfolio: typeof mockPortfolio) => {
      return getWorstPerformer(portfolio);
    },
    losingHoldings: (portfolio: typeof mockPortfolio) => {
      return getLosingHoldings(portfolio);
    },
  },

  Mutation: {
    sendMessage: (_: unknown, { content }: { content: string }) => {
      const aiResponse = generateAIResponse(content, mockPortfolio);

      return {
        message: {
          id: generateId(),
          role: 'assistant',
          content: aiResponse.content,
          timestamp: new Date().toISOString(),
          portfolioCard: aiResponse.portfolioCard || null,
        },
      };
    },
  },
};