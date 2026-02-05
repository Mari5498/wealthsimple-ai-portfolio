import {
  mockPortfolio,
  getSectorAllocation,
  getTopPerformer,
  getLosingHoldings,
  Portfolio,
} from '../data/portfolio.js';

interface AIResponse {
  content: string;
  portfolioCard?: {
    type: string;
    data: string;
  };
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(value);
};

const formatPercent = (value: number) => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

export const generateAIResponse = (userMessage: string, portfolio: Portfolio): AIResponse => {
  const lowerMessage = userMessage.toLowerCase();

  // Investment strategy question
  if (
    lowerMessage.includes('strategy') ||
    lowerMessage.includes('investment style') ||
    (lowerMessage.includes('describe') && lowerMessage.includes('portfolio'))
  ) {
    return {
      content: `Based on your holdings, your investment strategy appears to be **growth-oriented with a tech tilt**:

**Strategy Profile:**
• **48% Growth ETFs** (VFV, QQQ) - You're betting on broad market growth, especially US large-caps
• **39% Individual Tech** (NVDA, AAPL) - Higher conviction plays in technology leaders
• **13% Speculative** (IREN, APLD) - Small positions in high-risk AI infrastructure plays

**What this tells me:**
• You have a **long time horizon** (heavy equity exposure, no bonds)
• You're comfortable with **volatility** (tech concentration)
• You believe in the **AI/tech megatrend** (NVDA, APLD, IREN positions)

Your TFSA holds the growth ETFs (tax-efficient for gains), while your Trading account has the speculative picks. Smart tax positioning.`,
      portfolioCard: {
        type: 'sector',
        data: JSON.stringify(getSectorAllocation(portfolio)),
      },
    };
  }

  // Costco follow-up question
  if (
    lowerMessage.includes('costco') ||
    (lowerMessage.includes('cost') && (lowerMessage.includes('fit') || lowerMessage.includes('strategy')))
  ) {
    return {
      content: `Costco (COST) would actually be a **diversification play** rather than a fit with your current strategy. Here's why:

**How COST differs from your portfolio:**
• **Sector:** Consumer Staples (you're 0% in this sector currently)
• **Style:** Defensive value vs your growth orientation
• **Volatility:** Lower beta (~0.7) vs your high-beta holdings

**The case FOR adding COST:**
• Adds **sector diversification** you currently lack
• Defensive hedge if tech corrects
• Strong fundamentals (membership model, consistent growth)

**The case AGAINST:**
• Doesn't align with your apparent high-growth preference
• Lower expected returns than your current holdings in a bull market
• You'd be style-drifting from growth to blend

**My take:** If you want to stay true to your strategy, COST isn't the best fit. But if you're looking to reduce risk and diversify, it's a solid choice. Want me to suggest growth stocks that would fit better?`,
    };
  }

  // Portfolio overview
  if (
    lowerMessage.includes('portfolio') ||
    (lowerMessage.includes('how') && (lowerMessage.includes('doing') || lowerMessage.includes('going'))) ||
    lowerMessage.includes('overview') ||
    lowerMessage.includes('summary')
  ) {
    const accounts = portfolio.accounts;
    return {
      content: `Your portfolio is performing well! You're up **${formatPercent(portfolio.totalGainLossPercent)}** overall.

Here's the breakdown:
• **TFSA:** ${formatCurrency(accounts[1].value)} (${formatPercent(accounts[1].gainLossPercent!)})
• **RRSP:** ${formatCurrency(accounts[2].value)} (${formatPercent(accounts[2].gainLossPercent!)})
• **Trading:** ${formatCurrency(accounts[3].value)} (${formatPercent(accounts[3].gainLossPercent!)})

Your RRSP is your strongest performer thanks to NVDA's rally. Your Trading account is down due to volatility in AI infrastructure plays (APLD, IREN).`,
      portfolioCard: {
        type: 'summary',
        data: JSON.stringify({
          totalValue: portfolio.totalValue,
          gainLossPercent: portfolio.totalGainLossPercent,
        }),
      },
    };
  }

  // Best performer
  if (
    lowerMessage.includes('best') ||
    lowerMessage.includes('top') ||
    lowerMessage.includes('winner') ||
    (lowerMessage.includes('performer') && !lowerMessage.includes('worst'))
  ) {
    const top = getTopPerformer(portfolio);
    return {
      content: `Your best performer is **${top.symbol}** (${top.name}) with a gain of **${formatPercent(top.gainLossPercent)}**! 🚀

This position has added ${formatCurrency(top.gainLoss)} to your portfolio. NVIDIA's been on a tear thanks to AI demand driving their GPU sales through the roof.

It now makes up ${((top.value / portfolio.totalValue) * 100).toFixed(1)}% of your total portfolio - something to watch for concentration risk.`,
      portfolioCard: {
        type: 'holding',
        data: JSON.stringify(top),
      },
    };
  }

  // Worst performer / losing holdings
  if (
    lowerMessage.includes('worst') ||
    lowerMessage.includes('losing') ||
    lowerMessage.includes('down') ||
    lowerMessage.includes('loss') ||
    lowerMessage.includes('red')
  ) {
    const losers = getLosingHoldings(portfolio);

    if (losers.length === 0) {
      return {
        content: `Great news - none of your holdings are currently in the red! All positions are showing gains.`,
      };
    }

    const totalLoserValue = losers.reduce((sum, h) => sum + h.value, 0);
    return {
      content: `You have **${losers.length} holdings** currently in the red:

${losers.map(h => `• **${h.symbol}** is down ${formatPercent(h.gainLossPercent)} (${formatCurrency(h.gainLoss)})`).join('\n')}

Both are AI infrastructure plays in your Trading account. These are volatile positions - the sector has been choppy as investors debate AI capex sustainability. They're a small part of your portfolio (${((totalLoserValue / portfolio.totalValue) * 100).toFixed(1)}%), so the impact is limited.`,
      portfolioCard: {
        type: 'holdings-list',
        data: JSON.stringify({
          holdings: losers,
          title: 'Underperforming Holdings',
        }),
      },
    };
  }

  // Sector allocation
  if (
    lowerMessage.includes('sector') ||
    lowerMessage.includes('allocation') ||
    lowerMessage.includes('breakdown') ||
    lowerMessage.includes('diversif')
  ) {
    const sectors = getSectorAllocation(portfolio);
    return {
      content: `Here's your sector allocation:

${sectors.map(s => `• **${s.sector}:** ${s.percentage}%`).join('\n')}

You're heavily concentrated in technology and growth assets. This gives you high upside potential but also more volatility. Consider adding defensive sectors (utilities, consumer staples, healthcare) if you want to reduce risk.`,
      portfolioCard: {
        type: 'sector',
        data: JSON.stringify(sectors),
      },
    };
  }

  // Greeting
  if (
    lowerMessage.includes('hello') ||
    lowerMessage.includes('hi') ||
    lowerMessage.includes('hey')
  ) {
    return {
      content: `Hey! 👋 I'm your Portfolio Assistant. I can help you understand your investments, analyze your performance, and answer questions about your holdings.

Try asking me things like:
• "How's my portfolio doing?"
• "What's my best performer?"
• "What's my investment strategy?"`,
    };
  }

  // Default fallback
  return {
    content: `I'm not sure I understand that question. I can help you with:

• **Portfolio overview** - How your investments are performing
• **Individual holdings** - Details on specific stocks/ETFs
• **Sector allocation** - How your money is distributed
• **Account analysis** - TFSA, RRSP, or Trading account specifics
• **Investment strategy** - Understanding your approach

What would you like to know?`,
  };
};

export const getWelcomeMessage = (portfolio: Portfolio): AIResponse => {
  return {
    content: `Welcome back! 👋 Your portfolio is at **${formatCurrency(portfolio.totalValue)}**, up **${formatPercent(portfolio.totalGainLossPercent)}** all time.

I'm your AI assistant with direct access to your portfolio. Ask me anything about your investments, performance, or strategy.`,
    portfolioCard: {
      type: 'summary',
      data: JSON.stringify({
        totalValue: portfolio.totalValue,
        gainLossPercent: portfolio.totalGainLossPercent,
      }),
    },
  };
};