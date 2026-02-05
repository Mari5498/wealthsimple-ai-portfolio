import React, { useState } from 'react';
import { portfolio, formatCurrency, formatPercent } from '../data/portfolio';

// Header icons
const BellIcon = () => (
  <div className="relative">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
    <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-ws-red rounded-full border-2 border-ws-bg" />
  </div>
);

const GiftIcon = () => (
  <div className="relative">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <rect x="5" y="12" width="14" height="8" rx="1" />
      <line x1="12" y1="8" x2="12" y2="20" />
      <path d="M12 8c-2-2-4-2.5-4-4a2 2 0 0 1 4 0" />
      <path d="M12 8c2-2 4-2.5 4-4a2 2 0 0 0-4 0" />
    </svg>
    <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-ws-red rounded-full border-2 border-ws-bg" />
  </div>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="8" r="4" />
    <path d="M20 21a8 8 0 1 0-16 0" />
  </svg>
);

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

// Privacy dots for hiding values
const PrivacyDots = ({ size = 'lg' }: { size?: 'lg' | 'md' | 'sm' }) => {
  const dotSize = size === 'lg' ? 'w-3 h-3' : size === 'md' ? 'w-2.5 h-2.5' : 'w-2 h-2';
  const gap = size === 'lg' ? 'gap-1' : 'gap-0.5';
  const count = size === 'lg' ? 7 : size === 'md' ? 6 : 5;

  return (
    <div className={`flex items-center ${gap}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${dotSize} rounded-full bg-ws-textPrimary`} />
      ))}
    </div>
  );
};

interface LandingPageProps {
  onOpenChat: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenChat }) => {
  const [showValues, setShowValues] = useState(false);

  const tfsaAccount = portfolio.accounts.find(a => a.type === 'TFSA')!;
  const rrspAccount = portfolio.accounts.find(a => a.type === 'RRSP')!;
  const tradingAccount = portfolio.accounts.find(a => a.type === 'Trading')!;

  return (
    <div className="flex-1 flex flex-col bg-ws-bg overflow-auto hide-scrollbar">
      {/* Header */}
      <header className="relative flex items-center justify-between px-4 py-3 bg-ws-bg">
        <button className="p-1 text-ws-textPrimary z-10">
          <BellIcon />
        </button>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-ws-textTertiary" />
            <div className="bg-ws-cardLight px-4 py-1.5 rounded-full">
              <span className="text-ws-textPrimary text-sm font-medium">Home</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-ws-textTertiary" />
          </div>
        </div>
        <div className="flex items-center gap-3 z-10">
          <button className="p-1 text-ws-textPrimary">
            <GiftIcon />
          </button>
          <button className="p-1 text-ws-textPrimary">
            <ProfileIcon />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 px-4 pb-4">
        {/* Total Balance */}
        <div className="flex flex-col items-center py-8">
          <div className="flex items-center gap-2">
            <span className="text-ws-textPrimary text-4xl font-semibold">$</span>
            {showValues ? (
              <span className="text-ws-textPrimary text-4xl font-semibold">
                {portfolio.totalValue.toLocaleString('en-CA', { minimumFractionDigits: 2 })}
              </span>
            ) : (
              <PrivacyDots size="lg" />
            )}
            <button
              onClick={() => setShowValues(!showValues)}
              className="p-1 text-ws-textSecondary ml-1"
            >
              {showValues ? <EyeIcon /> : <EyeOffIcon />}
            </button>
          </div>
        </div>

        {/* Spend / Invest Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-ws-card rounded-ws p-4">
            <div className="text-ws-textSecondary text-sm mb-1">Spend</div>
            <div className="flex items-center gap-1">
              <span className="text-ws-textPrimary text-xl font-semibold">$</span>
              {showValues ? (
                <span className="text-ws-textPrimary text-xl font-semibold">2,450.32</span>
              ) : (
                <PrivacyDots size="md" />
              )}
            </div>
            <div className="flex items-center gap-1 mt-1">
              {showValues ? (
                <span className="text-ws-green text-sm">$124.50</span>
              ) : (
                <div className="flex items-center gap-0.5">
                  <span className="text-ws-green text-sm">$</span>
                  <PrivacyDots size="sm" />
                </div>
              )}
            </div>
          </div>
          <div className="bg-ws-card rounded-ws p-4">
            <div className="text-ws-textSecondary text-sm mb-1">Invest</div>
            <div className="flex items-center gap-1">
              <span className="text-ws-textPrimary text-xl font-semibold">$</span>
              {showValues ? (
                <span className="text-ws-textPrimary text-xl font-semibold">
                  {portfolio.totalValue.toLocaleString('en-CA', { minimumFractionDigits: 2 })}
                </span>
              ) : (
                <PrivacyDots size="md" />
              )}
            </div>
            <div className="flex items-center gap-1 mt-1">
              {showValues ? (
                <span className="text-ws-green text-sm">{formatPercent(portfolio.totalGainLossPercent)}</span>
              ) : (
                <div className="flex items-center gap-0.5">
                  <PrivacyDots size="sm" />
                  <span className="text-ws-green text-sm">%</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Holdings Row */}
        <div className="bg-ws-card rounded-ws p-4 flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* Stock icon circles */}
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold border-2 border-ws-card">V</div>
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs font-bold border-2 border-ws-card">Q</div>
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold border-2 border-ws-card">N</div>
            </div>
            <span className="text-ws-textPrimary font-medium">{portfolio.holdings.length} holdings</span>
          </div>
          <ArrowRightIcon />
        </div>

        {/* Accounts Section */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-ws-textPrimary text-lg font-semibold">Accounts</h2>
          <button className="p-2 text-ws-textSecondary">
            <EditIcon />
          </button>
        </div>

        {/* Account List */}
        <div className="space-y-2">
          {/* Chequing */}
          <div className="bg-ws-card rounded-ws p-4 flex items-center justify-between">
            <div>
              <div className="text-ws-textPrimary font-medium">Chequing</div>
              <div className="text-ws-textSecondary text-sm">Chequing</div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-ws-textPrimary font-medium">$</span>
              {showValues ? (
                <span className="text-ws-textPrimary font-medium">2,450.32</span>
              ) : (
                <PrivacyDots size="sm" />
              )}
            </div>
          </div>

          {/* TFSA */}
          <div className="bg-ws-card rounded-ws p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xl">💰</div>
              <div>
                <div className="text-ws-textPrimary font-medium">TFSA</div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-ws-textPrimary font-medium">$</span>
                {showValues ? (
                  <span className="text-ws-textPrimary font-medium">{tfsaAccount.value.toLocaleString('en-CA', { minimumFractionDigits: 2 })}</span>
                ) : (
                  <PrivacyDots size="sm" />
                )}
              </div>
              {showValues ? (
                <span className={`text-sm ${tfsaAccount.gainLossPercent >= 0 ? 'text-ws-green' : 'text-ws-red'}`}>
                  {formatPercent(tfsaAccount.gainLossPercent)}
                </span>
              ) : (
                <div className="flex items-center gap-0.5 justify-end">
                  <PrivacyDots size="sm" />
                  <span className="text-ws-green text-sm">%</span>
                </div>
              )}
            </div>
          </div>

          {/* RRSP */}
          <div className="bg-ws-card rounded-ws p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xl">📈</div>
              <div>
                <div className="text-ws-textPrimary font-medium">RRSP</div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-ws-textPrimary font-medium">$</span>
                {showValues ? (
                  <span className="text-ws-textPrimary font-medium">{rrspAccount.value.toLocaleString('en-CA', { minimumFractionDigits: 2 })}</span>
                ) : (
                  <PrivacyDots size="sm" />
                )}
              </div>
              {showValues ? (
                <span className={`text-sm ${rrspAccount.gainLossPercent >= 0 ? 'text-ws-green' : 'text-ws-red'}`}>
                  {formatPercent(rrspAccount.gainLossPercent)}
                </span>
              ) : (
                <div className="flex items-center gap-0.5 justify-end">
                  <PrivacyDots size="sm" />
                  <span className="text-ws-green text-sm">%</span>
                </div>
              )}
            </div>
          </div>

          {/* Trading */}
          <div className="bg-ws-card rounded-ws p-4 flex items-center justify-between border-2 border-ws-green">
            <div className="flex items-center gap-3">
              <div className="text-xl">📊</div>
              <div>
                <div className="text-ws-textPrimary font-medium">Trading</div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-ws-textPrimary font-medium">$</span>
                {showValues ? (
                  <span className="text-ws-textPrimary font-medium">{tradingAccount.value.toLocaleString('en-CA', { minimumFractionDigits: 2 })}</span>
                ) : (
                  <PrivacyDots size="sm" />
                )}
              </div>
              {showValues ? (
                <span className={`text-sm ${tradingAccount.gainLossPercent >= 0 ? 'text-ws-green' : 'text-ws-red'}`}>
                  {formatPercent(tradingAccount.gainLossPercent)}
                </span>
              ) : (
                <div className="flex items-center gap-0.5 justify-end">
                  <PrivacyDots size="sm" />
                  <span className="text-ws-red text-sm">%</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      <button
        onClick={onOpenChat}
        className="absolute bottom-24 right-6 w-14 h-14 bg-ws-green rounded-full flex items-center justify-center shadow-lg shadow-ws-green/30 hover:bg-ws-greenMuted transition-colors z-20"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );
};
