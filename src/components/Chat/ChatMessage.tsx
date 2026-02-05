import React from 'react';
import { formatCurrency, formatPercent, Holding } from '../../data/portfolio';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  portfolioCard?: {
    type: 'summary' | 'holding' | 'holdings-list' | 'sector';
    data: unknown;
  };
}

interface ChatMessageProps {
  message: Message;
}

// WealthSimple-style Portfolio Summary Card (like the main value display)
const PortfolioSummaryCard: React.FC<{ data: { totalValue: number; gainLossPercent: number } }> = ({ data }) => (
  <div className="bg-ws-card rounded-ws p-4 mt-3">
    <div className="text-ws-textSecondary text-xs tracking-wide mb-2">Total Portfolio</div>
    <div className="text-ws-textPrimary text-2xl font-semibold tracking-tight">
      {formatCurrency(data.totalValue)}
    </div>
    <div className={`text-sm font-medium mt-1 flex items-center gap-1 ${data.gainLossPercent >= 0 ? 'text-ws-green' : 'text-ws-red'}`}>
      {formatPercent(data.gainLossPercent)}
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        {data.gainLossPercent >= 0 ? (
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        ) : (
          <path d="M7 7L17 17M17 17H7M17 17V7" />
        )}
      </svg>
    </div>
  </div>
);

// WealthSimple-style Holding Card (like the Trading/Portfolios cards)
const HoldingCard: React.FC<{ holding: Holding; highlighted?: boolean }> = ({ holding, highlighted }) => (
  <div className={`bg-ws-card rounded-ws p-4 mt-3 ${highlighted ? 'border-2 border-ws-green' : ''}`}>
    <div className="flex justify-between items-start">
      <div>
        <div className="text-ws-textSecondary text-xs tracking-wide">{holding.sector}</div>
        <div className="text-ws-textPrimary text-lg font-semibold mt-1">{holding.symbol}</div>
        <div className="text-ws-textSecondary text-sm">{holding.name}</div>
      </div>
      <div className="text-right">
        <div className="text-ws-textPrimary text-lg font-semibold">{formatCurrency(holding.value)}</div>
        <div className={`text-sm font-medium ${holding.gainLossPercent >= 0 ? 'text-ws-green' : 'text-ws-red'}`}>
          {formatPercent(holding.gainLossPercent)}
        </div>
      </div>
    </div>
    <div className="mt-3 pt-3 border-t border-ws-border">
      <div className="flex justify-between text-sm">
        <span className="text-ws-textSecondary">{holding.shares} shares</span>
        <span className="text-ws-textSecondary">{holding.account}</span>
      </div>
    </div>
  </div>
);

// WealthSimple-style Holdings List (like the Market Recap list)
const HoldingsListCard: React.FC<{ holdings: Holding[]; title: string }> = ({ holdings, title }) => (
  <div className="bg-ws-card rounded-ws p-4 mt-3">
    <div className="flex justify-between items-center mb-4">
      <div className="text-ws-textSecondary text-xs tracking-wide">{title}</div>
      <div className="bg-ws-cardLight text-ws-textPrimary text-xs px-2 py-0.5 rounded-full font-medium">
        {holdings.length}
      </div>
    </div>
    <div className="space-y-3">
      {holdings.map((holding) => (
        <div key={holding.symbol} className="flex items-center gap-3">
          {/* Stock icon placeholder - colored circle with first letter */}
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
            holding.gainLossPercent >= 0 ? 'bg-ws-green/20 text-ws-green' : 'bg-ws-red/20 text-ws-red'
          }`}>
            {holding.symbol.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-ws-textPrimary font-medium">{holding.symbol}</div>
            <div className="text-ws-textSecondary text-xs truncate">{holding.name}</div>
          </div>
          <div className={`font-semibold ${holding.gainLossPercent >= 0 ? 'text-ws-green' : 'text-ws-red'}`}>
            {formatPercent(holding.gainLossPercent)}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// WealthSimple-style Sector Allocation Card
const SectorCard: React.FC<{ sectors: { sector: string; percentage: string; value: number }[] }> = ({ sectors }) => (
  <div className="bg-ws-card rounded-ws p-4 mt-3">
    <div className="text-ws-textSecondary text-xs tracking-wide mb-4">Sector Allocation</div>
    <div className="space-y-4">
      {sectors.map((s) => (
        <div key={s.sector}>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ws-textPrimary font-medium">{s.sector}</span>
            <span className="text-ws-textSecondary">{s.percentage}%</span>
          </div>
          <div className="h-2 bg-ws-cardLight rounded-full overflow-hidden">
            <div
              className="h-full bg-ws-green rounded-full transition-all duration-500"
              style={{ width: `${s.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Process content to render markdown-style bold text
  const renderContent = (content: string) => {
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className="max-w-[90%]">
        <div
          className={`px-4 py-3 ${
            isUser
              ? 'bg-ws-green text-white rounded-ws rounded-br-ws-xs'
              : 'bg-ws-card text-ws-textPrimary rounded-ws rounded-bl-ws-xs'
          }`}
        >
          <div className="text-[15px] leading-relaxed whitespace-pre-wrap">
            {renderContent(message.content)}
          </div>
        </div>

        {message.portfolioCard && (
          <>
            {message.portfolioCard.type === 'summary' && (
              <PortfolioSummaryCard data={message.portfolioCard.data as { totalValue: number; gainLossPercent: number }} />
            )}
            {message.portfolioCard.type === 'holding' && (
              <HoldingCard holding={message.portfolioCard.data as Holding} highlighted />
            )}
            {message.portfolioCard.type === 'holdings-list' && (
              <HoldingsListCard
                holdings={(message.portfolioCard.data as { holdings: Holding[]; title: string }).holdings}
                title={(message.portfolioCard.data as { holdings: Holding[]; title: string }).title}
              />
            )}
            {message.portfolioCard.type === 'sector' && (
              <SectorCard sectors={message.portfolioCard.data as { sector: string; percentage: string; value: number }[]} />
            )}
          </>
        )}

        <div className={`text-[11px] text-ws-textTertiary mt-1.5 ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};
